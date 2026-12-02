import React from 'react';

export default function GallerySection({ lang, galleries }) {
  const t = {
    id: { galleryTitle: "Galeri Lapangan & Workshop", galleryDesc: "Dokumentasi langsung kegiatan perbaikan dan perawatan unit alat berat di lapangan." },
    en: { galleryTitle: "Field & Workshop Gallery", galleryDesc: "Direct documentation of heavy equipment repair and maintenance activities in the field." }
  };
  const currentT = t[lang];

  return (
    <section id="galeri" className="py-20 md:py-24 max-w-7xl mx-auto px-4">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.galleryTitle}</h2>
        <div className="w-16 h-1 bg-[#D90429] mx-auto mt-3 rounded-full"></div>
        <p className="text-slate-600 mt-4 text-sm">{currentT.galleryDesc}</p>
      </div>
      <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
        {galleries.map((gal) => (
          <div key={gal.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl border border-slate-200 transition transform hover:-translate-y-1">
            <img src={gal.img} alt={gal.title} className="w-full h-60 sm:h-72 object-cover" />
            <div className="p-6"><h4 className="font-bold text-[#0B2545] text-base sm:text-lg">{gal.title}</h4></div>
          </div>
        ))}
      </div>
    </section>
  );
}