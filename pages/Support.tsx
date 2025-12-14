import React from 'react';
import { Mail, Instagram } from 'lucide-react';

export default function Support() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-serif text-3xl text-eterna-primary font-bold mb-8">Destek</h1>
      
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
        <p className="text-gray-600 mb-8">
          Herhangi bir sorunuz, öneriniz veya teknik bir probleminiz varsa bizimle iletişime geçmekten çekinmeyin.
          Ekibimiz en kısa sürede size geri dönüş sağlayacaktır.
        </p>

        <div className="space-y-6">
          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className="bg-white p-3 rounded-full shadow-sm text-eterna-primary">
              <Mail size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">E-posta</p>
              <a href="mailto:eterna2025@gmail.com" className="text-lg font-medium text-gray-800 hover:text-eterna-primary transition">
                eterna2025@gmail.com
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl">
            <div className="bg-white p-3 rounded-full shadow-sm text-eterna-secondary">
              <Instagram size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Sosyal Medya</p>
              <a href="https://instagram.com/eterna" target="_blank" rel="noopener noreferrer" className="text-lg font-medium text-gray-800 hover:text-eterna-secondary transition">
                @eterna
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
