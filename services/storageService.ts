import { db, isFirebaseConfigured } from '../firebase';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  getDoc, 
  doc, 
  orderBy, 
  serverTimestamp,
  deleteDoc
} from 'firebase/firestore';
import { AnalysisResult, StoredAnalysis } from '../types';

// Collection references
const getCollection = () => isFirebaseConfigured ? collection(db, 'analyses') : null;

// --- Mock Helpers ---
const getMockAnalyses = (): any[] => {
  const data = localStorage.getItem('eterna_analyses_data');
  return data ? JSON.parse(data) : [];
};

const saveMockAnalysis = (item: any) => {
  const current = getMockAnalyses();
  localStorage.setItem('eterna_analyses_data', JSON.stringify([item, ...current]));
};

const deleteMockAnalysis = (id: string) => {
    const current = getMockAnalyses();
    const filtered = current.filter(x => x.id !== id);
    localStorage.setItem('eterna_analyses_data', JSON.stringify(filtered));
}
// --------------------

export const saveAnalysis = async (userId: string, userEmail: string, analysis: AnalysisResult): Promise<string> => {
  if (isFirebaseConfigured) {
    try {
      const docRef = await addDoc(getCollection()!, {
        ...analysis,
        userId,
        userEmail,
        createdAt: serverTimestamp(),
        timestamp: Date.now() 
      });
      return docRef.id;
    } catch (error) {
      console.error("Error saving analysis:", error);
      throw error;
    }
  } else {
    // Mock Save
    const mockId = 'mock-analysis-' + Date.now();
    const mockEntry = {
      ...analysis,
      id: mockId,
      userId,
      userEmail,
      timestamp: Date.now(),
      createdAt: new Date().toISOString()
    };
    saveMockAnalysis(mockEntry);
    return mockId;
  }
};

export const getUserHistory = async (userId: string): Promise<StoredAnalysis[]> => {
  if (isFirebaseConfigured) {
    try {
      const q = query(
        getCollection()!, 
        where("userId", "==", userId),
        orderBy("timestamp", "desc")
      );
      
      const querySnapshot = await getDocs(q);
      const history: StoredAnalysis[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data() as any;
        history.push({
          ...data,
          id: doc.id 
        });
      });
      return history;
    } catch (error) {
      console.error("Error fetching history:", error);
      return [];
    }
  } else {
    // Mock Fetch
    const all = getMockAnalyses();
    return all.filter(a => a.userId === userId) as StoredAnalysis[];
  }
};

export const getAllAnalyses = async (): Promise<StoredAnalysis[]> => {
  if (isFirebaseConfigured) {
    try {
      const q = query(getCollection()!, orderBy("timestamp", "desc"));
      const querySnapshot = await getDocs(q);
      const history: StoredAnalysis[] = [];
      
      querySnapshot.forEach((doc) => {
        const data = doc.data() as any;
        history.push({
          ...data,
          id: doc.id
        });
      });
      return history;
    } catch (error) {
      console.error("Error fetching all analyses:", error);
      return [];
    }
  } else {
    // Mock Admin Fetch
    return getMockAnalyses() as StoredAnalysis[];
  }
};

export const getAnalysisById = async (id: string): Promise<StoredAnalysis | undefined> => {
  if (isFirebaseConfigured) {
    try {
      const docRef = doc(db, 'analyses', id);
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        const data = docSnap.data() as any;
        return { ...data, id: docSnap.id };
      } else {
        return undefined;
      }
    } catch (error) {
      console.error("Error fetching analysis:", error);
      return undefined;
    }
  } else {
    // Mock Get Single
    const all = getMockAnalyses();
    return all.find(a => a.id === id) as StoredAnalysis | undefined;
  }
};

export const deleteAnalysis = async (id: string): Promise<void> => {
    if (isFirebaseConfigured) {
        try {
            await deleteDoc(doc(db, 'analyses', id));
        } catch (error) {
            console.error("Error deleting analysis:", error);
            throw error;
        }
    } else {
        deleteMockAnalysis(id);
    }
}
