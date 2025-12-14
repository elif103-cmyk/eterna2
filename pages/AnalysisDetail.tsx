import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, AlertCircle, Calendar, User, Info } from 'lucide-react';
import { StoredAnalysis } from '../types';
import { getAnalysisById } from '../services/storageService';

const ReportSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
    <h3 className="font-serif text-xl font-bold text-eterna-primary mb-4 border-b border-gray-100 pb-2">{title}</h3>
    <p className="text-gray-700 leading-relaxed whitespace-pre-line">{content}</p>
  </div>
);

export default function AnalysisDetail() {
  const { id } = useParams();
  const [analysis, setAnalysis] = useState<StoredAnalysis | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDoc() {
      if (id) {
        setLoading(true);
        const data = await getAnalysisById(id);
        if (data) setAnalysis(data);
        setLoading(false);
      }
    }
    fetchDoc();
  }, [id]);

  if (loading) {
    return <div className="flex flex-col items-center justify-center min-h-[50vh]">Yükleniyor...</div>;
  }

  if (!analysis) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <p className="text-gray-500 mb-4">Analiz bulunamadı.</p>
        <Link to="/history" className="text-eterna-primary hover:underline">Geri Dön</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <Link to="/history" className="inline-flex items-center text-gray-500 hover:text-eterna-primary mb-6 transition">
        <ArrowLeft size={18} className="mr-1" /> Geçmişe Dön
      </Link>

      <div className="flex flex-col md:flex-row gap-8 mb-10 items-start">
        {/* Image */}
        <div className="w-full md:w-1/3">
           <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200">
             <img src={analysis.imageUrl} alt="Original Drawing" className="w-full h-auto object-cover" />
           </div>
        </div>

        {/* Metadata */}
        <div className="w-full md:w-2/3">
           <h1 className="font-serif text-3xl font-bold text-gray-900 mb-2">Analiz Raporu</h1>
           <div className="flex flex-wrap gap-4 mb-6">
              <span className="inline-flex items-center gap-1 text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                <Calendar size={14} /> {new Date(analysis.timestamp).toLocaleDateString('tr-TR')}
              </span>
              <span className="inline-flex items-center gap-1 text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                <User size={14} /> {analysis.profile.age} Yaş, {analysis.profile.gender || 'Belirtilmedi'}
              </span>
              <span className="inline-flex items-center gap-1 text-sm text-gray-500 bg-white px-3 py-1 rounded-full border border-gray-200">
                <Info size={14} /> Ruh Hali: {analysis.profile.mood}
              </span>
           </div>
           
           <div className="bg-eterna-primary/5 rounded-2xl p-5 border border-eterna-primary/10">
              <h4 className="font-bold text-eterna-primary mb-2">Özet</h4>
              <p className="text-gray-800 italic">"{analysis.summary}"</p>
           </div>
        </div>
      </div>

      {/* Warning */}
       <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 mb-10 flex gap-3">
          <AlertCircle className="text-yellow-700 shrink-0" size={24} />
          <p className="text-sm text-yellow-800">
            Bu sistem tıbbi teşhis koymaz. Çıktılar ön değerlendirme niteliğindedir. 
            Gerekli durumlarda psikolog/psikiyatrist kontrolü önerilir.
          </p>
        </div>

      {/* Report Content */}
      <div className="space-y-2">
        <ReportSection title="Genel Duygusal Değerlendirme" content={analysis.fullReport.emotionalAssessment} />
        <ReportSection title="Renk Kullanımı" content={analysis.fullReport.colorAnalysis} />
        <ReportSection title="Çizgi Dinamikleri" content={analysis.fullReport.lineDynamics} />
        <ReportSection title="Sembolizm ve Figürler" content={analysis.fullReport.symbolism} />
        <ReportSection title="Mekân Kullanımı" content={analysis.fullReport.spatialAnalysis} />
        <ReportSection title="Gelişimsel Uygunluk" content={analysis.fullReport.developmentalFit} />
        <ReportSection title="Bilimsel Dayanaklar" content={analysis.fullReport.scientificBasis} />
        
        <div className="mt-8 bg-[#366824] rounded-2xl p-8 shadow-xl text-white">
           <h3 className="font-serif text-2xl font-bold mb-4">Ebeveyn İçin Öneriler</h3>
           <p className="leading-relaxed opacity-90">{analysis.fullReport.parentAdvice}</p>
        </div>
      </div>

    </div>
  );
}
