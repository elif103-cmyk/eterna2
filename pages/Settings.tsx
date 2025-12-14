import React from 'react';
import { Bell, Shield, Moon, User } from 'lucide-react';

export default function Settings() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="font-serif text-3xl text-eterna-primary font-bold mb-8">Ayarlar</h1>

      <div className="space-y-6">
        
        {/* Account */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                 <User size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Hesap Bilgileri</h3>
                <p className="text-sm text-gray-500">Profil ve şifre yönetimi</p>
              </div>
           </div>
           <button className="text-sm font-medium text-eterna-primary hover:underline">Düzenle</button>
        </div>

         {/* Notifications */}
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-yellow-50 text-yellow-600 rounded-xl">
                 <Bell size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Bildirimler</h3>
                <p className="text-sm text-gray-500">E-posta ve uygulama bildirimleri</p>
              </div>
           </div>
            <div className="relative inline-block w-12 mr-2 align-middle select-none transition duration-200 ease-in">
                <input type="checkbox" name="toggle" id="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer checked:right-0 checked:border-green-400"/>
                <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
            </div>
        </div>

        {/* Theme */}
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between opacity-50 pointer-events-none">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                 <Moon size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Karanlık Mod</h3>
                <p className="text-sm text-gray-500">Yakında gelecek</p>
              </div>
           </div>
        </div>

         {/* Privacy */}
         <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex items-center justify-between">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                 <Shield size={24} />
              </div>
              <div>
                <h3 className="font-bold text-gray-800">Veri Yönetimi</h3>
                <p className="text-sm text-gray-500">KVKK ve veri silme talepleri</p>
              </div>
           </div>
            <button className="text-sm font-medium text-eterna-primary hover:underline">Yönet</button>
        </div>

      </div>
    </div>
  );
}
