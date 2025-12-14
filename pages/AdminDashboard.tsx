import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllAnalyses, deleteAnalysis } from '../services/storageService';
import { StoredAnalysis } from '../types';
import { Trash2, Eye, Calendar, User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function AdminDashboard() {
  const [analyses, setAnalyses] = useState<StoredAnalysis[]>([]);
  const [loading, setLoading] = useState(true);
  const { userRole } = useAuth();

  useEffect(() => {
    if (userRole === 'admin') {
        loadData();
    }
  }, [userRole]);

  const loadData = async () => {
    setLoading(true);
    const data = await getAllAnalyses();
    setAnalyses(data);
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Bu analizi silmek istediğinize emin misiniz?")) {
        await deleteAnalysis(id);
        loadData(); // Refresh
    }
  };

  if (userRole !== 'admin') {
      return <div className="p-8 text-center text-red-600">Yetkisiz Erişim</div>;
  }

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-serif text-3xl text-eterna-primary font-bold">Yönetici Paneli</h1>
        <div className="text-sm bg-white px-4 py-2 rounded-full border border-gray-200">
            Toplam Analiz: <strong>{analyses.length}</strong>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20">Yükleniyor...</div>
      ) : (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 border-b border-gray-100">
                        <tr>
                            <th className="p-4 font-serif text-gray-700 font-bold">Tarih</th>
                            <th className="p-4 font-serif text-gray-700 font-bold">Kullanıcı (Email)</th>
                            <th className="p-4 font-serif text-gray-700 font-bold">Çocuk</th>
                            <th className="p-4 font-serif text-gray-700 font-bold">Özet</th>
                            <th className="p-4 font-serif text-gray-700 font-bold text-right">İşlemler</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {analyses.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/50 transition">
                                <td className="p-4 text-sm text-gray-600">
                                    {new Date(item.timestamp).toLocaleDateString('tr-TR')}
                                </td>
                                <td className="p-4 text-sm font-medium text-gray-800">
                                    {(item as any).userEmail || 'Bilinmiyor'}
                                </td>
                                <td className="p-4 text-sm text-gray-600">
                                    {item.profile.age} yaş, {item.profile.gender}
                                </td>
                                <td className="p-4 text-sm text-gray-600 max-w-xs truncate">
                                    {item.summary}
                                </td>
                                <td className="p-4 flex justify-end gap-2">
                                    <Link 
                                        to={`/analysis/${item.id}`} 
                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                        title="Görüntüle"
                                    >
                                        <Eye size={18} />
                                    </Link>
                                    <button 
                                        onClick={() => handleDelete(item.id)}
                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                        title="Sil"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
             {analyses.length === 0 && (
                <div className="p-12 text-center text-gray-500">
                    Kayıtlı analiz bulunamadı.
                </div>
            )}
        </div>
      )}
    </div>
  );
}
