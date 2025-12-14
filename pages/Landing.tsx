import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, UploadCloud, BrainCircuit, FileText, ChevronLeft, ChevronRight, Check } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useAuth } from '../contexts/AuthContext';

export default function Landing() {
  const navigate = useNavigate();
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const { currentUser } = useAuth();

  const testimonials = [
    { text: "Çocuğumun çizimlerindeki detayları bu kadar derin yorumlayan bir sistem beklemiyordum. Gerçekten farkındalık yarattı.", author: "Ebrar", role: "6 yaş ebeveyni", stars: 5 },
    { text: "Öğrencimin çizim analizi sonucunda sosyal kaygıya işaret eden davranışları erken fark ettim.", author: "Ayşe", role: "Rehber Öğretmen", stars: 5 },
    { text: "Çocuğumun duygusal durumunu takip etmek için mükemmel bir kaynak oldu.", author: "Mehmet", role: "7 yaş ebeveyni", stars: 4 },
    { text: "Yapay zekâ destekli analizler oldukça açıklayıcıydı.", author: "Elif", role: "Anaokulu Öğretmeni", stars: 5 },
    { text: "Her öğrencimin bireysel ihtiyaçlarını fark etmemi sağladı.", author: "Hakan", role: "Okul Müdürü", stars: 5 },
  ];

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  const handleCtaClick = () => {
    if (currentUser) {
        navigate('/new-analysis');
    } else {
        navigate('/login');
    }
  };

  return (
    <div className="min-h-screen bg-eterna-bg flex flex-col">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 px-4 overflow-hidden">
        {/* Abstract background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-eterna-secondary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-eterna-primary/10 rounded-full blur-[80px] translate-y-1/4 -translate-x-1/4"></div>

        <div className="container mx-auto max-w-4xl text-center relative z-10">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-eterna-primary font-bold leading-tight mb-6">
            Çocuğunuzun iç dünyasını keşfetmeye hazır mısınız?
          </h1>
          <p className="font-sans text-lg md:text-xl text-eterna-secondary mb-10 max-w-2xl mx-auto">
            Bilinçli değerlendirme, duygusal ipuçları, uzman yaklaşımına yakın analizler!
          </p>
          <button 
            onClick={handleCtaClick}
            className="inline-flex items-center gap-2 px-8 py-4 bg-eterna-primary text-white rounded-full font-medium text-lg shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
          >
            Hemen analiz et! <ArrowRight size={20} />
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section id="nasil-calisir" className="py-20 bg-white/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 lg:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold text-eterna-primary">Nasıl Çalışır?</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-eterna-primary/10 rounded-2xl flex items-center justify-center text-eterna-primary mb-6">
                <UploadCloud size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold text-eterna-primary mb-3">Çizimi Yükle</h3>
              <p className="font-sans text-gray-600 leading-relaxed">
                Kullanıcı çocuğunun çizimini sisteme yükler. Çizim güvenli bir şekilde işlenir ve analiz işlemine hazırlanır.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center relative top-0 md:-top-4">
               <div className="w-16 h-16 bg-eterna-primary/10 rounded-2xl flex items-center justify-center text-eterna-primary mb-6">
                <BrainCircuit size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold text-eterna-primary mb-3">AI Analizi Gerçekleştirir</h3>
              <p className="font-sans text-gray-600 leading-relaxed">
                Model, renkler, çizgi baskısı, semboller, figürler ve sayfa yerleşimini değerlendirerek çocuk çizim analizi yapar. Yöntemler psikolog ve çocuk gelişim uzmanlarının referans aldığı bilimsel çizim analiz tekniklerine dayanır.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-white p-8 rounded-[2rem] shadow-lg hover:shadow-xl transition-shadow border border-gray-100 flex flex-col items-center text-center">
               <div className="w-16 h-16 bg-eterna-primary/10 rounded-2xl flex items-center justify-center text-eterna-primary mb-6">
                <FileText size={32} />
              </div>
              <h3 className="font-serif text-xl font-bold text-eterna-primary mb-3">Ayrıntılı Raporu Görüntüle</h3>
              <p className="font-sans text-gray-600 leading-relaxed">
                Sade, anlaşılır ve ebeveyn dostu bir analiz raporu sunulur. Kullanıcı bu raporu kaydedebilir ve Geçmiş Analizler bölümünde tekrar görüntüleyebilir.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-eterna-bg">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl font-bold text-eterna-primary">Kullanıcı Deneyimleri</h2>
          </div>

          <div className="relative bg-white rounded-3xl p-8 md:p-12 shadow-xl">
             <button onClick={prevTestimonial} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-eterna-primary transition">
                <ChevronLeft size={32} />
             </button>
             <button onClick={nextTestimonial} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 text-gray-400 hover:text-eterna-primary transition">
                <ChevronRight size={32} />
             </button>
             
             <div className="text-center px-8">
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonials[currentTestimonial].stars)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                <p className="font-serif text-xl md:text-2xl text-gray-700 italic mb-8">
                  "{testimonials[currentTestimonial].text}"
                </p>
                <div>
                  <h4 className="font-bold text-eterna-primary">{testimonials[currentTestimonial].author}</h4>
                  <p className="text-sm text-eterna-secondary">{testimonials[currentTestimonial].role}</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 pb-32 bg-white/50">
        <div className="container mx-auto px-4 lg:px-12">
           <div className="text-center mb-16">
            <h2 className="font-serif text-3xl font-bold text-eterna-primary">Paket Tercihleri</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Free */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col">
              <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">Ücretsiz Plan</h3>
              <div className="text-3xl font-bold text-eterna-primary mb-6">0₺ <span className="text-sm font-normal text-gray-500">/ Aylık</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> 1 hesap</li>
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> 25 analiz</li>
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> Temel değerlendirme</li>
                 <li className="flex items-center gap-2 text-sm text-gray-400"><span className="text-xs">✖</span> Reklamsız</li>
              </ul>
              <button className="w-full py-3 border border-eterna-primary text-eterna-primary rounded-xl font-medium hover:bg-eterna-primary hover:text-white transition">
                KULLANMAYA BAŞLA
              </button>
            </div>

            {/* Premium */}
            <div className="bg-[#366824] p-8 rounded-3xl shadow-2xl shadow-eterna-primary/30 border border-eterna-primary flex flex-col relative transform md:-translate-y-4">
              <div className="absolute top-0 right-0 bg-[#bb8585] text-white text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">ÖNERİLEN</div>
              <h3 className="font-serif text-xl font-bold text-white mb-2">Premium Plan</h3>
              <div className="text-3xl font-bold text-white mb-6">25₺ <span className="text-sm font-normal text-white/70">/ Aylık</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                 <li className="flex items-center gap-2 text-sm text-white/90"><Check size={16} className="text-white" /> 1 hesap</li>
                 <li className="flex items-center gap-2 text-sm text-white/90"><Check size={16} className="text-white" /> 50 analiz</li>
                 <li className="flex items-center gap-2 text-sm text-white/90"><Check size={16} className="text-white" /> Reklamsız</li>
                 <li className="flex items-center gap-2 text-sm text-white/90"><Check size={16} className="text-white" /> Gelişmiş rapor</li>
              </ul>
              <button className="w-full py-3 bg-white text-eterna-primary rounded-xl font-bold hover:bg-[#f6f0ea] transition">
                PREMIUM OL
              </button>
            </div>

             {/* Duo */}
            <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 flex flex-col">
              <h3 className="font-serif text-xl font-bold text-gray-800 mb-2">Duo Planı</h3>
              <div className="text-3xl font-bold text-eterna-primary mb-6">50₺ <span className="text-sm font-normal text-gray-500">/ Aylık</span></div>
              <ul className="space-y-3 mb-8 flex-1">
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> 2 hesap</li>
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> Sınırsız analiz</li>
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> Tüm premium özellikler</li>
                 <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-600" /> Aile / öğretmen uyumlu</li>
              </ul>
              <button className="w-full py-3 border border-eterna-primary text-eterna-primary rounded-xl font-medium hover:bg-eterna-primary hover:text-white transition">
                PREMIUM OL
              </button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
