import React from 'react';

export default function Hero({ lang }) {
  const t = {
    id: {
      heroBadge: "Trusted Professional Partner",
      heroTitle: "Solusi Terpadu Perbaikan Alat Berat & Marine Engine",
      heroDesc: "Penyedia jasa perbaikan, remanufacturing komponen, inspeksi teknis, serta Field Mechanic Contract (FMC) terpercaya untuk sektor pertambangan, perkebunan, dan infrastruktur di Kalimantan Timur.",
      heroBtn: "Form Request Service",
      heroCheck: "Cek Status WO",
      servicesTitle: "Layanan Unggulan PT TBS",
      service1: "Field Mechanic Contract (FMC) & Backup Services",
      service2: "Remanufacturing Komponen Utama Alat Berat",
      service3: "Inspeksi Teknis & Troubleshooting Volvo, CAT, Komatsu",
      service4: "Penyediaan Suku Cadang Resmi & Berkualitas"
    },
    en: {
      heroBadge: "Trusted Professional Partner",
      heroTitle: "Integrated Heavy Equipment & Marine Engine Repair Solutions",
      heroDesc: "Trusted provider of repair services, component remanufacturing, technical inspection, and Field Mechanic Contract (FMC) for mining, plantation, and infrastructure sectors in East Kalimantan.",
      heroBtn: "Request Service Form",
      heroCheck: "Check WO Status",
      servicesTitle: "PT TBS Featured Services",
      service1: "Field Mechanic Contract (FMC) & Backup Services",
      service2: "Heavy Equipment Main Component Remanufacturing",
      service3: "Technical Inspection & Troubleshooting Volvo, CAT, Komatsu",
      service4: "Official & Quality Spare Parts Supply"
    }
  };
  const currentT = t[lang];

  return (
    <section id="beranda" className="relative bg-gradient-to-br from-[#0B2545] via-[#112d4e] to-[#081b33] text-white py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D90429_1px,transparent_1px)] [background-size:16px_16px]"></div>
      <div className="max-w-7xl mx-auto px-4 relative z-10 grid md:grid-cols-2 gap-10 md:gap-12 items-center">
        <div>
          <span className="bg-[#D90429]/20 text-[#D90429] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider border border-[#D90429]/30 shadow-sm">{currentT.heroBadge}</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mt-5 leading-tight tracking-tight">{currentT.heroTitle}</h1>
          <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">{currentT.heroDesc}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <a href="#request-service" className="bg-[#D90429] text-white text-center px-6 py-3.5 rounded-lg font-semibold hover:bg-red-700 transition shadow-lg">{currentT.heroBtn}</a>
            <a href="#tracking" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-center px-6 py-3.5 rounded-lg font-semibold transition backdrop-blur-sm">{currentT.heroCheck}</a>
          </div>
        </div>
        <div className="bg-white/10 p-6 sm:p-8 rounded-2xl border border-white/15 backdrop-blur-md shadow-2xl relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#D90429]/10 rounded-full blur-2xl"></div>
          <h3 className="text-lg font-bold mb-4 text-white border-b border-white/10 pb-3 flex items-center"><i className="fa fa-shield-alt text-[#D90429] mr-2"></i> {currentT.servicesTitle}</h3>
          <ul className="space-y-3.5 text-xs sm:text-sm text-slate-200">
            <li className="flex items-center"><i className="fa fa-check-circle text-[#D90429] mr-3 text-base"></i> {currentT.service1}</li>
            <li className="flex items-center"><i className="fa fa-check-circle text-[#D90429] mr-3 text-base"></i> {currentT.service2}</li>
            <li className="flex items-center"><i className="fa fa-check-circle text-[#D90429] mr-3 text-base"></i> {currentT.service3}</li>
            <li className="flex items-center"><i className="fa fa-check-circle text-[#D90429] mr-3 text-base"></i> {currentT.service4}</li>
          </ul>
        </div>
      </div>
    </section>
  );
}