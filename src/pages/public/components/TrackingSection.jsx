import React, { useState } from 'react';

export default function TrackingSection({ lang = 'id' }) {
  const [searchWo, setSearchWo] = useState('');
  const [trackedData, setTrackedData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const stages = [
    'Pengecekan Awal (Inspection)',
    'Pembongkaran (Disassembly)',
    'Penggantian Sparepart & Remanufacturing',
    'Selesai & Final Testing',
  ];

  const t = {
    id: {
      badge: 'Transparansi Progres Kerja',
      title: 'Live Service Tracking Work Order',
      subtitle: 'Masukkan Nomor Work Order Anda untuk mengecek tahapan perbaikan unit secara real-time.',
      placeholder: 'Masukkan Nomor WO (Contoh: WO/TBS/20261119/123)',
      trackBtn: 'Lacak Status',
      searching: 'Mencari...',
      notFound: 'Nomor Work Order tidak ditemukan. Periksa kembali penulisan nomor WO Anda.',
      client: 'Klien / Perusahaan',
      unit: 'Unit Alat Berat',
      jobsite: 'Lokasi Jobsite',
      issue: 'Keluhan / Pekerjaan',
      currentStatus: 'Status Pengerjaan Saat Ini',
    },
    en: {
      badge: 'Work Progress Transparency',
      title: 'Live Service Tracking Work Order',
      subtitle: 'Enter your Work Order Number to check your unit repair stages in real-time.',
      placeholder: 'Enter WO Number (Example: WO/TBS/20261119/123)',
      trackBtn: 'Track Status',
      searching: 'Searching...',
      notFound: 'Work Order Number not found. Please check your WO number again.',
      client: 'Client / Company',
      unit: 'Heavy Equipment Unit',
      jobsite: 'Jobsite Location',
      issue: 'Issue / Scope of Work',
      currentStatus: 'Current Repair Status',
    },
  };
  const currentT = t[lang];

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!searchWo.trim()) return;

    setLoading(true);
    setErrorMsg('');
    setTrackedData(null);

    try {
      const res = await fetch(
        `http://localhost:5000/api/work-orders/track?wo=${encodeURIComponent(searchWo.trim())}`
      );
      if (res.ok) {
        const data = await res.json();
        setTrackedData(data);
      } else {
        setErrorMsg(currentT.notFound);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Gagal terhubung ke server tracking.');
    } finally {
      setLoading(false);
    }
  };

  const currentStageIndex = trackedData
    ? stages.findIndex((stage) => stage === trackedData.status)
    : -1;

  return (
    <section id="tracking" className="py-20 md:py-24 bg-[#0B2545] text-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <span className="inline-block bg-white/10 text-red-400 text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-3">
            {currentT.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold">{currentT.title}</h2>
          <p className="text-slate-300 mt-2 text-sm max-w-xl mx-auto">{currentT.subtitle}</p>
        </div>

        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-3 max-w-2xl mx-auto">
          <input
            type="text"
            required
            placeholder={currentT.placeholder}
            value={searchWo}
            onChange={(e) => setSearchWo(e.target.value)}
            className="flex-1 bg-white text-slate-900 rounded-xl px-4 py-3.5 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-[#D90429]"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-[#D90429] hover:bg-red-700 text-white font-bold px-6 py-3.5 rounded-xl text-sm transition shadow-lg cursor-pointer"
          >
            <i className="fa fa-search mr-2"></i>
            {loading ? currentT.searching : currentT.trackBtn}
          </button>
        </form>

        {errorMsg && (
          <div className="max-w-2xl mx-auto mt-6 bg-red-500/20 border border-red-400/40 text-red-200 px-5 py-4 rounded-xl text-sm text-center">
            <i className="fa fa-exclamation-circle mr-2"></i>
            {errorMsg}
          </div>
        )}

        {trackedData && (
          <div className="max-w-3xl mx-auto mt-8 bg-white text-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase">Work Order Number</span>
                <h3 className="text-xl font-mono font-extrabold text-[#0B2545]">{trackedData.wo_number}</h3>
              </div>
              <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-extrabold px-3.5 py-1.5 rounded-full self-start sm:self-center">
                {trackedData.status}
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 py-5 border-b border-slate-200 text-sm">
              <div>
                <span className="block text-xs text-slate-400 font-semibold">{currentT.client}</span>
                <span className="font-bold text-[#0B2545]">{trackedData.client_name}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 font-semibold">{currentT.unit}</span>
                <span className="font-bold text-[#0B2545]">{trackedData.unit_type}</span>
              </div>
              <div>
                <span className="block text-xs text-slate-400 font-semibold">{currentT.jobsite}</span>
                <span className="font-bold text-[#0B2545]">{trackedData.jobsite}</span>
              </div>
            </div>

            <div className="py-4 border-b border-slate-200">
              <span className="block text-xs text-slate-400 font-semibold mb-1">{currentT.issue}</span>
              <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-lg border border-slate-200">
                {trackedData.issue_desc}
              </p>
            </div>

            <div className="pt-6">
              <span className="block text-xs font-bold text-slate-500 uppercase mb-4">
                {currentT.currentStatus}
              </span>
              <div className="space-y-3">
                {stages.map((stage, idx) => {
                  const isDone = idx <= currentStageIndex;
                  const isCurrent = idx === currentStageIndex;
                  return (
                    <div
                      key={stage}
                      className={`flex items-center gap-3 p-3 rounded-xl border ${
                        isCurrent
                          ? 'bg-blue-50 border-[#0B2545] font-bold text-[#0B2545]'
                          : isDone
                          ? 'bg-emerald-50/60 border-emerald-200 text-emerald-800'
                          : 'bg-slate-50 border-slate-200 text-slate-400'
                      }`}
                    >
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                          isDone ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-500'
                        }`}
                      >
                        {isDone ? <i className="fa fa-check"></i> : idx + 1}
                      </div>
                      <span className="text-xs sm:text-sm">{stage}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}