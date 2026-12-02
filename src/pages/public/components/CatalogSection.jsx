import React, { useState } from 'react';

export default function CatalogSection({ lang, spareparts }) {
  const [filterUnit, setFilterUnit] = useState('all');

  const t = {
    id: {
      catalogTitle: "Katalog Sparepart Digital",
      catalogDesc: "Suku cadang resmi alat berat Volvo, CAT, dan Komatsu (Confidential Pricing sesuai kebijakan perusahaan).",
      filterAll: "Semua Unit",
      inquiry: "Inquiry",
      empty: "Belum ada data suku cadang untuk kategori ini."
    },
    en: {
      catalogTitle: "Digital Spare Parts Catalog",
      catalogDesc: "Official heavy equipment spare parts for Volvo, CAT, and Komatsu (Confidential Pricing according to company policy).",
      filterAll: "All Units",
      inquiry: "Inquiry",
      empty: "No spare parts data available for this category."
    }
  };
  const currentT = t[lang];

  const filteredParts = spareparts.filter(
    (item) => filterUnit === 'all' || item.brand === filterUnit
  );

  return (
    <section id="katalog" className="py-20 md:py-24 bg-slate-200/60 border-y border-slate-300/60">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.catalogTitle}</h2>
            <p className="text-slate-600 mt-2 text-sm">{currentT.catalogDesc}</p>
          </div>
          <div>
            <select
              value={filterUnit}
              onChange={(e) => setFilterUnit(e.target.value)}
              className="bg-white border border-slate-300 rounded-lg px-4 py-2.5 text-sm font-semibold text-[#0B2545] focus:outline-none shadow-sm cursor-pointer"
            >
              <option value="all">{currentT.filterAll}</option>
              <option value="Volvo">Volvo</option>
              <option value="CAT">CAT</option>
              <option value="Komatsu">Komatsu</option>
              <option value="Marine Engine">Marine Engine</option>
            </select>
          </div>
        </div>

        {filteredParts.length === 0 ? (
          <div className="bg-white rounded-2xl p-8 text-center text-slate-500 text-sm border border-slate-200">
            {currentT.empty}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {filteredParts.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 flex flex-col justify-between transition transform hover:-translate-y-1">
                {item.img_url ? (
                  <img src={item.img_url} alt={item.name} className="w-full h-48 object-cover border-b border-slate-100" />
                ) : (
                  <div className="w-full h-48 bg-slate-100 flex items-center justify-center text-slate-400 border-b border-slate-100">
                    <i className="fa fa-cogs text-4xl"></i>
                  </div>
                )}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <span className="bg-blue-100 text-[#0B2545] text-xs font-bold px-3 py-1 rounded-full">{item.brand}</span>
                      <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">{item.stock_status}</span>
                    </div>
                    <h4 className="font-bold text-lg text-[#0B2545] mt-2">{item.name}</h4>
                    <p className="text-xs text-slate-500 mt-1 font-mono bg-slate-100 inline-block px-2 py-0.5 rounded">Part No: {item.part_no}</p>
                    <p className="text-slate-600 text-sm mt-3 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-100 flex justify-between items-center">
                    <span className="text-xs text-slate-400 italic">Confidential Price</span>
                    <a
                      href={`https://wa.me/6281234567890?text=${encodeURIComponent(`Halo Admin PT TBS, saya tertarik dengan ${item.name} (Part No: ${item.part_no})`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="bg-[#0B2545] text-white px-4 py-2 rounded-lg text-xs font-semibold hover:bg-blue-900 transition flex items-center shadow"
                    >
                      <i className="fab fa-whatsapp mr-1.5 text-sm"></i> {currentT.inquiry}
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}