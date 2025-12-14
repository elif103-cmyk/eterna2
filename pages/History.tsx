import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight } from 'lucide-react';
import { StoredAnalysis } from '../types';
import { getUserHistory } from '../services/storageService';
import { useAuth } from '../contexts/AuthContext';

export default function History() {
  const [history, setHistory] = useState<StoredAnalysis[]>([]);
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (currentUser) {
        setLoading(true);
        const data = await getUserHistory(currentUser.uid);
        setHistory(data);
        setLoading(false);
      }
    }
    fetchData();
  }, [currentUser]);

  if (loading) {
    return <div className="max-w-6xl mx-auto pt-12 text-center">Yükleniyor...</div>;
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="font-serif text-3xl text-eterna-primary font-bold mb-8">Geçmiş Analizler</h1>

      {history.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl border border-gray-100">
          <p className="text-gray-500 mb-6 text-lg">Henüz bir analiz bulunmuyor.</p>
          <Link to="/new-analysis" className="inline-block px-6 py-3 bg-eterna-primary text-white rounded-full font-medium shadow hover:bg-[#2b521d] transition">
            Yeni Analiz Başlat
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {history.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition border border-gray-100 overflow-hidden flex flex-col">
              <div className="h-48 overflow-hidden bg-gray-50 relative">
                <img src={item.imageUrl} alt="Analysis Thumbnail" className="w-full h-full object-cover" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-eterna-primary">
                    {item.profile.age} Yaş
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-gray-400 text-xs mb-3">
                  <Calendar size={14} />
                  {new Date(item.timestamp).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
                </div>
                <h3 className="font-serif text-lg font-bold text-gray-800 mb-2 line-clamp-2">
                  {item.summary}
                </h3>
                <p className="text-gray-500 text-sm line-clamp-3 mb-6 flex-1">
                   {item.fullReport.emotionalAssessment.substring(0, 100)}...
                </p>
                <Link 
                  to={`/analysis/${item.id}`} 
                  className="mt-auto w-full flex items-center justify-center gap-2 py-2.5 border border-eterna-primary text-eterna-primary rounded-xl font-medium text-sm hover:bg-eterna-primary hover:text-white transition group"
                >
                  Detayları Gör <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
