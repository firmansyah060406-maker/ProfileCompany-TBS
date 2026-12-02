import React from 'react';

export default function Footer({ lang }) {
  const t = {
    id: { contactUs: "Kontak Resmi", opHours: "Jam Operasional", footerNote: "PT Tama Buana Service. Capstone Project EPD - Polnes. All rights reserved." },
    en: { contactUs: "Official Contact", opHours: "Operational Hours", footerNote: "PT Tama Buana Service. Capstone Project EPD - Polnes. All rights reserved." }
  };
  const currentT = t[lang];

  return (
    <footer className="bg-[#061424] text-white py-14 border-t border-blue-950">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center space-x-3 mb-4">
            <div className="bg-[#D90429] text-white p-2 rounded-lg font-bold text-lg shadow">PT TBS</div>
            <span className="font-bold text-base tracking-wide">Tama Buana Service</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">Penyedia jasa perbaikan alat berat dan marine engine terkemuka di Samarinda, Kalimantan Timur.</p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4 text-[#D90429] uppercase tracking-wider">{currentT.contactUs}</h4>
          <p className="text-xs text-slate-300 mb-2.5"><i className="fa fa-map-marker-alt mr-2 text-[#D90429]"></i>Jl. Moeis Hasan, Simpang Tiga, Loa Janan Ilir, Samarinda</p>
          <p className="text-xs text-slate-300 mb-2.5"><i className="fa fa-phone-alt mr-2 text-[#D90429]"></i>+62 812-3456-7890</p>
          <p className="text-xs text-slate-300"><i className="fa fa-envelope mr-2 text-[#D90429]"></i>info@tamabuanaservice.co.id</p>
        </div>
        <div>
          <h4 className="font-bold text-sm mb-4 text-[#D90429] uppercase tracking-wider">{currentT.opHours}</h4>
          <p className="text-xs text-slate-300 mb-2.5"><i className="fa fa-clock mr-2 text-[#D90429]"></i>Senin - Sabtu: 08.00 - 17.00 WITA</p>
          <p className="text-xs text-slate-300"><i className="fa fa-headset mr-2 text-[#D90429]"></i>Layanan Darurat FMC (Field Mechanic): 24 Jam</p>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 mt-10 pt-8 border-t border-slate-800 text-center text-xs text-slate-500">
        &copy; 2026 {currentT.footerNote}
      </div>
    </footer>
  );
}