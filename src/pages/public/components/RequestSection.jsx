import React, { useState } from 'react';

export default function RequestSection({ lang = 'id', refreshData }) {
  const [formData, setFormData] = useState({
    client_name: '',
    phone: '',
    unit_type: '',
    jobsite: '',
    issue_desc: '',
  });
  const [loading, setLoading] = useState(false);
  const [createdWo, setCreatedWo] = useState(null);
  const [copied, setCopied] = useState(false);

  const t = {
    id: {
      badge: 'Layanan Lapangan & Workshop',
      title: 'Request Service Alat Berat',
      subtitle: 'Ajukan jadwal perbaikan atau inspeksi unit. Sistem akan otomatis menerbitkan Nomor Work Order untuk pelacakan progres.',
      clientLabel: 'Nama Perusahaan / Klien',
      clientPlaceholder: 'Contoh: PT Kalimantan Prima Coal / Bpk. Budi',
      phoneLabel: 'Nomor WhatsApp Aktif',
      phonePlaceholder: 'Contoh: 081234567890',
      unitLabel: 'Tipe / Model Unit',
      unitPlaceholder: 'Contoh: Excavator Volvo EC210B / CAT 320D',
      jobsiteLabel: 'Lokasi Jobsite / Area',
      jobsitePlaceholder: 'Contoh: Samarinda / Tenggarong / Sangatta',
      issueLabel: 'Deskripsi Kerusakan / Kebutuhan Servis',
      issuePlaceholder: 'Jelaskan kendala unit, kode error, atau komponen yang perlu dicek...',
      submitBtn: 'Kirim Request & Buat Work Order',
      submitting: 'Memproses Work Order...',
      successTitle: 'Work Order Berhasil Diterbitkan!',
      successDesc: 'Simpan nomor Work Order di bawah ini untuk memantau progres pengerjaan unit Anda secara langsung.',
      copyBtn: 'Salin Nomor WO',
      copiedBtn: 'Tersalin!',
      waBtn: 'Konfirmasi via WhatsApp',
    },
    en: {
      badge: 'Field & Workshop Service',
      title: 'Heavy Equipment Service Request',
      subtitle: 'Schedule unit repair or inspection. The system will automatically issue a Work Order Number for live progress tracking.',
      clientLabel: 'Company / Client Name',
      clientPlaceholder: 'Example: PT Kalimantan Prima Coal / Mr. Budi',
      phoneLabel: 'Active WhatsApp Number',
      phonePlaceholder: 'Example: 081234567890',
      unitLabel: 'Unit Type / Model',
      unitPlaceholder: 'Example: Volvo EC210B Excavator / CAT 320D',
      jobsiteLabel: 'Jobsite Location / Area',
      jobsitePlaceholder: 'Example: Samarinda / Tenggarong / Sangatta',
      issueLabel: 'Issue Description / Service Needs',
      issuePlaceholder: 'Describe the unit issue, error codes, or components to inspect...',
      submitBtn: 'Submit Request & Generate Work Order',
      submitting: 'Generating Work Order...',
      successTitle: 'Work Order Successfully Issued!',
      successDesc: 'Save the Work Order number below to track your unit repair progress live.',
      copyBtn: 'Copy WO Number',
      copiedBtn: 'Copied!',
      waBtn: 'Confirm via WhatsApp',
    },
  };
  const currentT = t[lang];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setCopied(false);

    try {
      const res = await fetch('http://localhost:5000/api/work-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const data = await res.json();
        setCreatedWo(data);
        setFormData({
          client_name: '',
          phone: '',
          unit_type: '',
          jobsite: '',
          issue_desc: '',
        });
        if (refreshData) refreshData();
      } else {
        alert('Gagal mengirim request service. Pastikan server backend aktif.');
      }
    } catch (err) {
      console.error(err);
      alert('Terjadi kesalahan koneksi ke server.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyWo = () => {
    if (createdWo?.wo_number) {
      navigator.clipboard.writeText(createdWo.wo_number);
      setCopied(true);
    }
  };

return (
    <section id="request-service" className="py-20 md:py-24 bg-white border-t border-slate-200 scroll-mt-16">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="inline-block bg-red-100 text-[#D90429] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider mb-3">
            {currentT.badge}
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2545]">{currentT.title}</h2>
          <p className="text-slate-600 mt-2 text-sm max-w-2xl mx-auto">{currentT.subtitle}</p>
        </div>

        {createdWo && (
          <div className="mb-8 bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center shadow-sm">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3">
              <i className="fa fa-check text-xl"></i>
            </div>
            <h3 className="text-lg font-extrabold text-[#0B2545]">{currentT.successTitle}</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-md mx-auto">{currentT.successDesc}</p>

            <div className="my-4 inline-block bg-white border-2 border-dashed border-[#0B2545] px-6 py-3 rounded-xl">
              <span className="font-mono text-lg sm:text-xl font-extrabold text-[#0B2545] tracking-wide">
                {createdWo.wo_number}
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-3 mt-2">
              <button
                type="button"
                onClick={handleCopyWo}
                className="bg-[#0B2545] text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-blue-900 transition cursor-pointer"
              >
                <i className="fa fa-copy mr-1.5"></i>
                {copied ? currentT.copiedBtn : currentT.copyBtn}
              </button>
              <a
                href={`https://wa.me/6281234567890?text=${encodeURIComponent(
                  `Halo Admin PT TBS, saya baru mengajukan Request Service.\nNo. WO: ${createdWo.wo_number}\nKlien: ${createdWo.client_name}\nUnit: ${createdWo.unit_type}\nJobsite: ${createdWo.jobsite}`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-emerald-700 transition flex items-center"
              >
                <i className="fab fa-whatsapp mr-1.5 text-sm"></i>
                {currentT.waBtn}
              </a>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1.5">{currentT.clientLabel}</label>
              <input
                type="text"
                required
                placeholder={currentT.clientPlaceholder}
                value={formData.client_name}
                onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1.5">{currentT.phoneLabel}</label>
              <input
                type="tel"
                required
                placeholder={currentT.phonePlaceholder}
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1.5">{currentT.unitLabel}</label>
              <input
                type="text"
                required
                placeholder={currentT.unitPlaceholder}
                value={formData.unit_type}
                onChange={(e) => setFormData({ ...formData, unit_type: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-[#0B2545] mb-1.5">{currentT.jobsiteLabel}</label>
              <input
                type="text"
                required
                placeholder={currentT.jobsitePlaceholder}
                value={formData.jobsite}
                onChange={(e) => setFormData({ ...formData, jobsite: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B2545] mb-1.5">{currentT.issueLabel}</label>
            <textarea
              rows="4"
              required
              placeholder={currentT.issuePlaceholder}
              value={formData.issue_desc}
              onChange={(e) => setFormData({ ...formData, issue_desc: e.target.value })}
              className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
            ></textarea>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#0B2545] text-white py-3.5 rounded-xl font-bold text-sm hover:bg-blue-900 transition shadow-md cursor-pointer disabled:opacity-60"
          >
            <i className="fa fa-wrench mr-2"></i>
            {loading ? currentT.submitting : currentT.submitBtn}
          </button>
        </form>
      </div>
    </section>
  );
}