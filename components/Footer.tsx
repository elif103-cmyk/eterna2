import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

const Modal: React.FC<{ isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }> = ({ isOpen, onClose, title, children }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={onClose}>
      <div 
        ref={modalRef}
        className="bg-[#f6f0ea] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-eterna-primary px-6 py-4 flex justify-between items-center">
          <h3 className="text-white font-serif text-xl">{title}</h3>
          <button onClick={onClose} className="text-white hover:bg-white/20 p-1 rounded-full transition">
            <X size={24} />
          </button>
        </div>
        <div className="p-8 max-h-[70vh] overflow-y-auto text-eterna-text font-sans leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
};

export default function Footer() {
  const [modalState, setModalState] = useState<{ type: 'about' | 'kvkk' | 'ethics' | null }>({ type: null });

  const closeModal = () => setModalState({ type: null });

  return (
    <footer className="bg-white border-t border-[#e0e0e0] py-12 mt-auto">
      <div className="container mx-auto px-4 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 text-center md:text-left">
          
          {/* About Us */}
          <div>
            <h4 className="font-serif text-eterna-primary text-lg font-bold mb-4">Hakkımızda</h4>
            <button 
              onClick={() => setModalState({ type: 'about' })}
              className="text-gray-600 hover:text-eterna-primary hover:underline transition font-sans"
            >
              Bizi Tanıyın
            </button>
          </div>

          {/* Security */}
          <div>
            <h4 className="font-serif text-eterna-primary text-lg font-bold mb-4">Güvenlik</h4>
            <div className="flex flex-col space-y-2 items-center md:items-start">
              <button 
                onClick={() => setModalState({ type: 'kvkk' })}
                className="text-gray-600 hover:text-eterna-primary hover:underline transition font-sans"
              >
                KVKK Bilgilendirmesi
              </button>
              <button 
                onClick={() => setModalState({ type: 'ethics' })}
                className="text-gray-600 hover:text-eterna-primary hover:underline transition font-sans"
              >
                AI Etik İlkeleri
              </button>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-eterna-primary text-lg font-bold mb-4">İletişim</h4>
            <p className="text-gray-600 mb-2">eterna2025@gmail.com</p>
            <p className="text-gray-600">Instagram: @eterna</p>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-400 font-sans text-sm">ETERNA 2025. All rights reserved.</p>
        </div>
      </div>

      {/* Modals */}
      <Modal 
        isOpen={modalState.type === 'about'} 
        onClose={closeModal} 
        title="Biz Kimiz?"
      >
        <p className="mb-4">Biz Bahar İlayda Sabuncu, Büşra Küçük ve Elif Eren; Yönetim Bilişim Sistemleri 3. sınıf öğrencileri olarak teknolojiyi insan yararına kullanmayı amaçlayan bir ekibiz.</p>
        <p className="mb-4">Eterna projesi, çocukların çizimlerine gizlenmiş duygu, düşünce ve ipuçlarını daha iyi anlamak için yola çıktığımız bir çalışmadır. Psikologların ve psikiyatristlerin bilimsel yaklaşımlarından, çocuk çizimleri üzerine yapılan akademik araştırmalardan ve geniş veri setlerinden yararlanarak; çizim analizini kolay, anlaşılır ve güvenilir hale getirmeyi hedefliyoruz.</p>
        <p>Amacımız; ailelerin ve uzmanların çocukların iç dünyasına dair farkındalık kazanmasını sağlamak, bunu yaparken de süreci güvenilir, sade ve ulaşılabilir bir deneyime dönüştürmektir. Eterna, öğrenciyken başlayan bir hayalin; teknolojiyi toplumsal fayda ile birleştirme isteğimizin ilk adımıdır. Geliştirmeye ve yenilemeye devam ediyoruz.</p>
      </Modal>

      <Modal 
        isOpen={modalState.type === 'kvkk'} 
        onClose={closeModal} 
        title="KVKK Aydınlatma Metni"
      >
        <ul className="list-disc list-inside space-y-3">
          <li>ETERNA kapsamında kullanıcı tarafından yüklenen çizimler ve girilen bilgiler, yalnızca analiz oluşturma ve kullanıcıya geri bildirim sunma amacıyla işlenmektedir.</li>
          <li>Kimlik bilgileri talep edilmez ve veriler üçüncü kişilerle paylaşılmaz.</li>
          <li>Veriler, kullanıcının açık rızası doğrultusunda ve 6698 sayılı Kişisel Verilerin Korunması Kanunu (KVKK) kapsamında işlenmektedir.</li>
          <li>Kullanıcı, dilediği zaman verilerinin silinmesini talep edebilir.</li>
          <li>İletişim: eterna2025@gmail.com</li>
          <li className="font-bold text-eterna-primary">Sunulan analizler tanı, teşhis veya tedavi amacı taşımaz.</li>
        </ul>
      </Modal>

      <Modal 
        isOpen={modalState.type === 'ethics'} 
        onClose={closeModal} 
        title="AI Etik İlkeleri"
      >
        <ul className="list-disc list-inside space-y-3">
          <li>ETERNA’da kullanılan yapay zekâ sistemi, tanı koymaz ve klinik değerlendirme yerine geçmez.</li>
          <li>Analizler, bilimsel literatüre dayalı ihtimaller üzerinden üretilir ve farkındalık amaçlıdır.</li>
          <li>Yapay zekâ nihai karar verici değildir; yalnızca destekleyici bir araçtır.</li>
          <li>Ayrımcı, etiketleyici veya kesin yargı içeren ifadelerden kaçınılır.</li>
          <li>Çocuklara ait veriler yüksek hassasiyetle korunur ve etik sınırlar içinde işlenir.</li>
        </ul>
      </Modal>

    </footer>
  );
}
