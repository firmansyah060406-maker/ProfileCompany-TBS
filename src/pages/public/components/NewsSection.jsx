import React, { useState } from 'react';

export default function NewsSection({ lang, newsList }) {
  const [selectedNews, setSelectedNews] = useState(null);

  const t = {
    id: { newsTitle: "Berita & Kegiatan Perusahaan", readMore: "Baca Selengkapnya →", close: "Tutup" },
    en: { newsTitle: "Company News & Activities", readMore: "Read More →", close: "Close" }
  };
  const currentT = t[lang];

  return (
    <>
      <section id="berita" className="py-20 md:py-24 bg-slate-200/60 border-y border-slate-300/60">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.newsTitle}</h2>
            <div className="w-16 h-1 bg-[#D90429] mx-auto mt-3 rounded-full"></div>
          </div>
          <div className={`grid gap-6 md:gap-8 ${newsList.length === 1 ? 'max-w-xl mx-auto' : 'sm:grid-cols-2'}`}>
            {newsList.map((news) => (
              <div 
                key={news.id} 
                onClick={() => setSelectedNews(news)}
                className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col cursor-pointer hover:shadow-lg hover:border-[#D90429] transition transform hover:-translate-y-1"
              >
                <img src={news.img} alt={news.title} className="w-full h-52 object-cover" />
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2.5 py-1 rounded">{news.date}</span>
                    <h3 className="font-bold text-lg sm:text-xl text-[#0B2545] mt-3">{news.title}</h3>
                    <p className="text-slate-600 text-sm mt-2.5 line-clamp-2 leading-relaxed">{news.desc}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center text-xs font-bold text-[#D90429]">
                    {currentT.readMore}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {selectedNews && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative">
              <img src={selectedNews.img} alt={selectedNews.title} className="w-full h-64 sm:h-72 object-cover" />
              <button onClick={() => setSelectedNews(null)} className="absolute top-4 right-4 bg-black/60 hover:bg-black text-white w-9 h-9 rounded-full flex items-center justify-center transition">
                <i className="fa fa-times"></i>
              </button>
            </div>
            <div className="p-6 sm:p-8 overflow-y-auto space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{selectedNews.date}</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545] leading-snug">{selectedNews.title}</h2>
              <div className="w-12 h-1 bg-[#D90429] rounded-full"></div>
              <p className="text-slate-700 text-base leading-relaxed whitespace-pre-line">{selectedNews.desc}</p>
            </div>
            <div className="p-4 bg-slate-50 border-t border-slate-100 text-right">
              <button onClick={() => setSelectedNews(null)} className="bg-[#0B2545] text-white px-6 py-2.5 rounded-lg font-semibold text-sm hover:bg-blue-900 transition">
                {currentT.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}