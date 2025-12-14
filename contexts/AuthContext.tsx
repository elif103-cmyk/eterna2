import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth';
import { auth, db, isFirebaseConfigured } from '../firebase';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';

interface AuthContextType {
  currentUser: User | null;
  userRole: 'user' | 'admin' | null;
  loading: boolean;
  logout: () => Promise<void>;
  login: (email: string, pass: string) => Promise<void>;
  register: (email: string, pass: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<'user' | 'admin' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isFirebaseConfigured) {
      // Real Firebase Auth Listener
      const unsubscribe = onAuthStateChanged(auth, async (user) => {
        setCurrentUser(user);
        if (user) {
          try {
            const userDoc = await getDoc(doc(db, "users", user.uid));
            if (userDoc.exists()) {
              setUserRole(userDoc.data().role as 'user' | 'admin');
            } else {
              setUserRole('user');
            }
          } catch (error) {
            console.error("Error fetching user role:", error);
            setUserRole('user');
          }
        } else {
          setUserRole(null);
        }
        setLoading(false);
      });
      return unsubscribe;
    } else {
      // Mock Auth Initialization
      const storedUser = localStorage.getItem('eterna_mock_user');
      if (storedUser) {
        const userObj = JSON.parse(storedUser);
        setCurrentUser(userObj);
        setUserRole(userObj.email.includes('admin') ? 'admin' : 'user');
      }
      setLoading(false);
    }
  }, []);

  const login = async (email: string, pass: string) => {
    if (isFirebaseConfigured) {
      await signInWithEmailAndPassword(auth, email, pass);
    } else {
      // Mock Login
      if (pass.length < 6) throw new Error("Şifre en az 6 karakter olmalı (Demo)");
      
      const mockUser: any = {
        uid: 'mock-user-id-' + Math.random().toString(36).substr(2, 9),
        email: email,
        emailVerified: true,
        displayName: email.split('@')[0],
      };
      
      localStorage.setItem('eterna_mock_user', JSON.stringify(mockUser));
      setCurrentUser(mockUser);
      setUserRole(email.includes('admin') ? 'admin' : 'user');
    }
  };

  const register = async (email: string, pass: string) => {
    if (isFirebaseConfigured) {
      const userCredential = await createUserWithEmailAndPassword(auth, email, pass);
      const user = userCredential.user;
      await setDoc(doc(db, "users", user.uid), {
        email: user.email,
        role: 'user',
        createdAt: serverTimestamp()
      });
    } else {
      // Mock Register
      await login(email, pass); // Same logic for mock
    }
  };

  const logout = async () => {
    if (isFirebaseConfigured) {
      await signOut(auth);
    } else {
      localStorage.removeItem('eterna_mock_user');
      setCurrentUser(null);
      setUserRole(null);
    }
    localStorage.removeItem("isLoggedIn");
  };

  const value = {
    currentUser,
    userRole,
    loading,
    logout,
    login,
    register
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
