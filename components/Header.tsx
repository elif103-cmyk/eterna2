import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const scrollToHowItWorks = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById('nasil-calisir');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLoginClick = () => {
    if (currentUser) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  const handleLogoClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#f6f0ea]/90 backdrop-blur-md border-b border-[#e6ded5]">
      <div className="container mx-auto px-4 lg:px-12 h-20 flex items-center justify-between">
        <Link 
          to="/" 
          onClick={handleLogoClick}
          className="flex items-center gap-3 group"
        >
          <img src="/logo.png" alt="Eterna Logo" className="h-12 w-auto object-contain" />
          <span className="text-2xl font-serif font-bold text-eterna-primary tracking-tight group-hover:opacity-80 transition-opacity">
            ETERNA
          </span>
        </Link>

        <nav className="hidden md:flex items-center space-x-8">
          <a href="#nasil-calisir" onClick={scrollToHowItWorks} className="text-sm font-sans font-medium text-gray-700 hover:text-eterna-primary transition">
            Nasıl Çalışır?
          </a>
          <span className="text-sm font-sans font-medium text-gray-700 hover:text-eterna-primary transition cursor-pointer">
            Paketler
          </span>
          <span className="text-sm font-sans font-medium text-gray-700 hover:text-eterna-primary transition cursor-pointer">
            Örnekler
          </span>
        </nav>

        <div className="flex items-center gap-4">
          <button onClick={handleLoginClick} className="p-2 text-eterna-primary hover:bg-[#eae0d5] rounded-full transition">
            <User size={20} />
          </button>
          
          {!currentUser ? (
             <button 
                onClick={() => navigate('/login')}
                className="hidden sm:block px-5 py-2 bg-eterna-primary text-white font-sans font-medium text-sm rounded-full shadow-lg shadow-eterna-primary/20 hover:bg-[#2b521d] transition"
              >
                Giriş Yap
              </button>
          ) : (
             <button 
                onClick={() => navigate('/dashboard')}
                className="hidden sm:block px-5 py-2 border border-eterna-primary text-eterna-primary font-sans font-medium text-sm rounded-full hover:bg-eterna-primary hover:text-white transition"
              >
                Panel
              </button>
          )}
        </div>
      </div>
    </header>
  );
}
