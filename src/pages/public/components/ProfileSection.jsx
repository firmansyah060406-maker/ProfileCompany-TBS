import React from 'react';

export default function ProfileSection({ lang, vision, mission }) {
  const t = {
    id: { aboutTitle: "Tentang PT Tama Buana Service", aboutDesc: "Berkedudukan di Kota Samarinda, Kalimantan Timur, berdedikasi tinggi dalam mendukung keandalan operasional alat berat pelanggan.", visionTitle: "Visi Perusahaan", missionTitle: "Misi Perusahaan" },
    en: { aboutTitle: "About PT Tama Buana Service", aboutDesc: "Headquartered in Samarinda City, East Kalimantan, highly dedicated to supporting customers' heavy equipment operational reliability.", visionTitle: "Company Vision", missionTitle: "Company Mission" }
  };
  const currentT = t[lang];

  return (
    <section id="profil" className="py-20 md:py-24 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.aboutTitle}</h2>
        <div className="w-16 h-1 bg-[#D90429] mx-auto mt-3 rounded-full"></div>
        <p className="text-slate-600 mt-4 text-sm sm:text-base leading-relaxed">{currentT.aboutDesc}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
        <div className="space-y-6">
          <div className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] mb-3 flex items-center"><i className="fa fa-eye text-[#D90429] mr-3"></i>{currentT.visionTitle}</h3>
            <p className="text-slate-600 text-sm leading-relaxed">{vision}</p>
          </div>
          <div className="bg-white p-7 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition">
            <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] mb-3 flex items-center"><i className="fa fa-bullseye text-[#D90429] mr-3"></i>{currentT.missionTitle}</h3>
            <ul className="text-slate-600 text-sm space-y-2.5">
              {mission.map((m, idx) => (
                <li key={idx} className="flex items-start"><span className="font-bold mr-2 text-[#D90429]">{idx + 1}.</span><span>{m}</span></li>
              ))}
            </ul>
          </div>
        </div>
        <div className="bg-gradient-to-tr from-[#0B2545] to-[#13315c] rounded-2xl h-72 sm:h-96 flex items-center justify-center text-slate-300 font-semibold relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=60')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545] via-transparent to-transparent"></div>
          <div className="relative z-10 text-center p-6">
            <i className="fa fa-industry text-5xl sm:text-6xl text-[#D90429] mb-3"></i>
            <span className="block text-white text-sm sm:text-base font-bold">Workshop & Field Operations PT TBS</span>
            <span className="block text-slate-300 text-xs mt-1">Samarinda, Kalimantan Timur</span>
          </div>
        </div>
      </div>
    </section>
  );
}