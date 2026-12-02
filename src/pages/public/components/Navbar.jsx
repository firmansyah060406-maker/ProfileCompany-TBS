import React, { useState } from 'react';

export default function Navbar({ lang, setLang, setCurrentView }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = {
    id: {
      navHome: "Beranda", navProfile: "Profil & Visi Misi", navKatalog: "Katalog Sparepart",
      navGaleri: "Galeri Lapangan", navBerita: "Berita", navJobsite: "Peta Jobsite", navRequest: "Request Service"
    },
    en: {
      navHome: "Home", navProfile: "Profile & Vision Mission", navKatalog: "Sparepart Catalog",
      navGaleri: "Field Gallery", navBerita: "News", navJobsite: "Jobsite Map", navRequest: "Request Service"
    }
  };
  const currentT = t[lang];

  return (
    <>
      <div className="bg-[#0B2545] text-white text-xs py-2.5 px-4 border-b border-blue-900">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-6">
            <span><i className="fa fa-phone-alt text-[#D90429] mr-1.5"></i>+62 812-3456-7890</span>
            <span><i className="fa fa-envelope text-[#D90429] mr-1.5"></i>info@tamabuanaservice.co.id</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center bg-blue-950 px-2 py-0.5 rounded border border-blue-800 shadow-inner">
              <button onClick={() => setLang('id')} className={`px-2 py-0.5 rounded font-bold text-xs transition ${lang === 'id' ? 'bg-[#D90429] text-white' : 'text-slate-300'}`}>🇮🇩 ID</button>
              <span className="text-blue-700 mx-1">|</span>
              <button onClick={() => setLang('en')} className={`px-2 py-0.5 rounded font-bold text-xs transition ${lang === 'en' ? 'bg-[#D90429] text-white' : 'text-slate-300'}`}>🇬🇧 EN</button>
            </div>
            <button onClick={() => setCurrentView('admin')} className="hover:text-[#D90429] transition font-medium"><i className="fa fa-lock mr-1"></i> Admin</button>
          </div>
        </div>
      </div>

      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="bg-[#0B2545] text-white p-2 rounded-lg font-bold text-lg tracking-wider shadow">PT <span className="text-[#D90429]">TBS</span></div>
            <div>
              <span className="block font-bold text-xs sm:text-sm text-[#0B2545]">TAMA BUANA SERVICE</span>
              <span className="block text-[9px] sm:text-[10px] text-slate-500 uppercase tracking-widest font-semibold">Heavy Equipment & Marine Engine</span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-6 font-medium text-xs xl:text-sm">
            <a href="#beranda" className="text-[#D90429] font-semibold hover:text-[#0B2545] transition">{currentT.navHome}</a>
            <a href="#profil" className="hover:text-[#D90429] transition">{currentT.navProfile}</a>
            <a href="#katalog" className="hover:text-[#D90429] transition">{currentT.navKatalog}</a>
            <a href="#galeri" className="hover:text-[#D90429] transition">{currentT.navGaleri}</a>
            <a href="#berita" className="hover:text-[#D90429] transition">{currentT.navBerita}</a>
            <a href="#jobsite" className="hover:text-[#D90429] transition">{currentT.navJobsite}</a>
          </div>

          <div className="flex items-center space-x-3">
            <a href="#request-service" className="hidden sm:inline-block bg-[#D90429] text-white px-4 py-2 rounded-md font-semibold text-xs md:text-sm hover:bg-red-700 transition shadow-md">
              <i className="fa fa-tools mr-2"></i>{currentT.navRequest}
            </a>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden text-[#0B2545] text-xl focus:outline-none p-2">
              <i className={`fa ${mobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-100 px-4 py-4 space-y-3 shadow-lg">
            <a href="#beranda" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navHome}</a>
            <a href="#profil" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navProfile}</a>
            <a href="#katalog" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navKatalog}</a>
            <a href="#galeri" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navGaleri}</a>
            <a href="#berita" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navBerita}</a>
            <a href="#jobsite" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-medium text-slate-700 hover:text-[#D90429]">{currentT.navJobsite}</a>
            <a href="#request-service" onClick={() => setMobileMenuOpen(false)} className="block text-center bg-[#D90429] text-white py-2 rounded font-semibold text-sm">{currentT.navRequest}</a>
          </div>
        )}
      </nav>
    </>
  );
}