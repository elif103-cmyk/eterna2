import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import Landing from './pages/Landing';
import NewAnalysis from './pages/NewAnalysis';
import History from './pages/History';
import AnalysisDetail from './pages/AnalysisDetail';
import Support from './pages/Support';
import Settings from './pages/Settings';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import { AuthProvider, useAuth } from './contexts/AuthContext';

// Dashboard Layout Wrapper
const DashboardLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const { currentUser, loading } = useAuth();

  useEffect(() => {
    if (!loading && !currentUser) {
      navigate('/login');
    }
  }, [currentUser, loading, navigate]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-eterna-bg">Yükleniyor...</div>;
  if (!currentUser) return null;

  return (
    <div className="flex min-h-screen bg-eterna-bg">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header for Dashboard */}
        <header className="md:hidden bg-white border-b border-gray-200 px-4 h-16 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-3">
             <img src="/logo.png" alt="Eterna Logo" className="h-8 w-auto object-contain" />
             <div className="font-serif font-bold text-eterna-primary text-xl">ETERNA</div>
          </div>
          <button onClick={() => setSidebarOpen(true)} className="p-2 text-gray-600">
            <Menu size={24} />
          </button>
        </header>

        <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
          {children}
        </main>
        
        {/* Only show simplified footer inside dashboard if needed, or rely on main footer logic */}
        <div className="md:hidden">
          <Footer />
        </div>
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          
          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<DashboardLayout><History /></DashboardLayout>} />
          <Route path="/new-analysis" element={<DashboardLayout><NewAnalysis /></DashboardLayout>} />
          <Route path="/history" element={<DashboardLayout><History /></DashboardLayout>} />
          <Route path="/analysis/:id" element={<DashboardLayout><AnalysisDetail /></DashboardLayout>} />
          <Route path="/support" element={<DashboardLayout><Support /></DashboardLayout>} />
          <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
          
          {/* Admin Route */}
          <Route path="/admin" element={<DashboardLayout><AdminDashboard /></DashboardLayout>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
