import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, Loader2, AlertCircle } from 'lucide-react';
import { ChildProfile } from '../types';
import { analyzeDrawing } from '../services/geminiService';
import { saveAnalysis } from '../services/storageService';
import { useAuth } from '../contexts/AuthContext';

export default function NewAnalysis() {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [profile, setProfile] = useState<ChildProfile>({
    age: '',
    gender: '',
    mood: '',
    context: ''
  });
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
      setError(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !profile.age || !profile.mood) {
      setError("Lütfen gerekli alanları doldurun ve bir resim yükleyin.");
      return;
    }

    if (!currentUser) {
      setError("Oturum süreniz dolmuş. Lütfen tekrar giriş yapın.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const result = await analyzeDrawing(file, profile);
      // Save with User ID and Email
      const analysisId = await saveAnalysis(currentUser.uid, currentUser.email || 'unknown', result);
      navigate(`/analysis/${analysisId}`);
    } catch (err: any) {
      setError(err.message || "Analiz başarısız oldu.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="font-serif text-3xl text-eterna-primary font-bold mb-8">Yeni Analiz</h1>
      
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        
        {/* Warning Banner */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-8 flex gap-3">
          <AlertCircle className="text-yellow-700 shrink-0" size={24} />
          <p className="text-sm text-yellow-800">
            Bu sistem tıbbi teşhis koymaz. Çıktılar ön değerlendirme niteliğindedir. 
            Gerekli durumlarda psikolog/psikiyatrist kontrolü önerilir.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          
          <div className="grid md:grid-cols-2 gap-8">
            {/* Child Info */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl text-gray-800">Çocuk Bilgileri</h3>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Yaş *</label>
                <input 
                  type="number" 
                  value={profile.age}
                  onChange={e => setProfile({...profile, age: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eterna-primary focus:ring-1 focus:ring-eterna-primary outline-none transition"
                  placeholder="Örn: 7"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cinsiyet (Opsiyonel)</label>
                <select 
                  value={profile.gender}
                  onChange={e => setProfile({...profile, gender: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eterna-primary focus:ring-1 focus:ring-eterna-primary outline-none transition bg-white"
                >
                  <option value="">Seçiniz</option>
                  <option value="Kız">Kız</option>
                  <option value="Erkek">Erkek</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ruh Hali *</label>
                <select 
                  value={profile.mood}
                  onChange={e => setProfile({...profile, mood: e.target.value as any})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eterna-primary focus:ring-1 focus:ring-eterna-primary outline-none transition bg-white"
                  required
                >
                  <option value="">Seçiniz</option>
                  <option value="mutlu">Mutlu</option>
                  <option value="kaygılı">Kaygılı</option>
                  <option value="öfkeli">Öfkeli</option>
                  <option value="kararsız">Kararsız</option>
                  <option value="üzgün">Üzgün</option>
                  <option value="bilinmiyor">Bilinmiyor</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Ek Bilgi / Bağlam</label>
                <textarea 
                  value={profile.context}
                  onChange={e => setProfile({...profile, context: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-eterna-primary focus:ring-1 focus:ring-eterna-primary outline-none transition h-32 resize-none"
                  placeholder="Örn: Son dönemde okul değişikliği yaptı, yeni bir kardeşi oldu..."
                />
              </div>
            </div>

            {/* File Upload */}
            <div className="space-y-6">
              <h3 className="font-serif text-xl text-gray-800">Çizim Yükle</h3>
              
              <div className={`
                border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center text-center transition-colors h-full min-h-[300px]
                ${preview ? 'border-eterna-primary bg-[#f6f0ea]/50' : 'border-gray-300 hover:border-eterna-primary hover:bg-gray-50'}
              `}>
                {preview ? (
                  <div className="relative w-full h-full flex flex-col items-center">
                    <img src={preview} alt="Preview" className="max-h-64 object-contain rounded-lg shadow-sm mb-4" />
                    <button 
                      type="button" 
                      onClick={() => { setFile(null); setPreview(null); }}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Resmi Kaldır
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload size={48} className="text-gray-400 mb-4" />
                    <p className="text-gray-600 font-medium mb-2">Resmi buraya sürükleyin veya seçin</p>
                    <p className="text-xs text-gray-400 mb-6">PNG, JPG (Maks. 5MB)</p>
                    <label className="cursor-pointer bg-white px-6 py-2 border border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:bg-gray-50 transition shadow-sm">
                      Dosya Seç
                      <input type="file" className="hidden" accept="image/png, image/jpeg" onChange={handleFileChange} />
                    </label>
                  </>
                )}
              </div>
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 text-red-700 rounded-xl text-sm text-center">
              {error}
            </div>
          )}

          <div className="flex justify-end pt-4">
            <button 
              type="submit" 
              disabled={loading}
              className="px-8 py-4 bg-eterna-primary text-white rounded-full font-bold text-lg shadow-lg hover:bg-[#2b521d] transition flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <><Loader2 className="animate-spin" /> Analiz Ediliyor...</> : 'Analiz Et'}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
