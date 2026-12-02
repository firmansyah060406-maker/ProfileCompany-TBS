import React from 'react';

export default function ProfileTab({ vision, setVision, mission, setMission }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
      <h3 className="text-xl font-bold text-[#0B2545]">Pengaturan Visi & Misi Perusahaan</h3>
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Visi Perusahaan</label>
          <textarea rows="3" value={vision} onChange={(e)=>setVision(e.target.value)} className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-sm focus:outline-none"></textarea>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">Misi Perusahaan (Pisahkan dengan baris baru)</label>
          <textarea rows="5" value={mission.join('\n')} onChange={(e)=>setMission(e.target.value.split('\n'))} className="w-full bg-slate-50 border border-slate-300 rounded-xl p-3.5 text-sm focus:outline-none font-sans"></textarea>
        </div>
        <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-xs font-semibold">
          <i className="fa fa-check-circle mr-1.5"></i> Perubahan visi dan misi akan langsung tersimpan dan otomatis memperbarui halaman utama website.
        </div>
      </div>
    </div>
  );
}