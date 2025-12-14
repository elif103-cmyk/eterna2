import React from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, History, LifeBuoy, Settings, LogOut, ShieldCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const navigate = useNavigate();
  const { logout, userRole } = useAuth();
  
  const navItems = [
    { to: "/dashboard", icon: <LayoutDashboard size={22} />, label: "Genel Bakış" },
    { to: "/new-analysis", icon: <PlusCircle size={22} />, label: "Yeni Analiz" },
    { to: "/history", icon: <History size={22} />, label: "Geçmiş Analizler" },
    { to: "/support", icon: <LifeBuoy size={22} />, label: "Destek" },
    { to: "/settings", icon: <Settings size={22} />, label: "Ayarlar" },
  ];

  if (userRole === 'admin') {
    navItems.push({ to: "/admin", icon: <ShieldCheck size={22} />, label: "Yönetici Paneli" });
  }

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`
          fixed md:sticky top-0 left-0 h-screen z-30 w-64 bg-white border-r border-[#e0e0e0]
          transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        <div className="flex flex-col h-full p-6">
          <div className="mb-10 flex items-center justify-between md:justify-start">
             {/* Logo linking to Home */}
            <Link 
              to="/" 
              className="flex items-center gap-3 group"
            >
              <img src="/logo.png" alt="Eterna Logo" className="h-10 w-auto object-contain" />
              <span className="text-2xl font-serif font-bold text-eterna-primary tracking-tight group-hover:opacity-80 transition-opacity">
                ETERNA
              </span>
            </Link>
            <button className="md:hidden" onClick={() => setIsOpen(false)}>
              <span className="text-2xl">&times;</span>
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) => `
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                  font-sans font-medium text-sm
                  ${isActive 
                    ? 'bg-eterna-primary text-white shadow-md' 
                    : 'text-gray-600 hover:bg-[#f1ebe5] hover:text-eterna-primary'}
                `}
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="border-t border-gray-100 pt-6">
             <button 
                onClick={handleLogout}
                className="flex items-center gap-3 px-4 py-3 w-full text-left text-eterna-secondary hover:bg-red-50 rounded-xl transition-colors font-medium text-sm"
             >
                <LogOut size={22} />
                <span>Çıkış Yap</span>
             </button>
          </div>
        </div>
      </aside>
    </>
  );
}
