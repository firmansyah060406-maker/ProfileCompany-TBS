import React, { useState, useEffect } from 'react';

export default function PublicPage({
  setCurrentView,
  vision,
  mission = [],
  spareparts = [],
  galleries = [],
  newsList = [],
  workOrders = [],
  setWorkOrders,
  serviceRequests = [],
  setServiceRequests,
  jobsites = [],
}) {
  const [lang, setLang] = useState('ID');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [searchPart, setSearchPart] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');

  const [woQuery, setWoQuery] = useState('');
  const [searchedWoId, setSearchedWoId] = useState(null);
  const [woNotFound, setWoNotFound] = useState(false);

  const [activeSiteId, setActiveSiteId] = useState(jobsites[0]?.id || null);
  const [selectedNews, setSelectedNews] = useState(null);

  const [reqForm, setReqForm] = useState({
    companyName: '',
    picName: '',
    phone: '',
    unitModel: '',
    location: 'Jobsite Loa Janan',
    complaint: '',
  });
  const [submittedWo, setSubmittedWo] = useState(null);

  useEffect(() => {
    if (jobsites.length > 0 && !jobsites.some((s) => s.id === activeSiteId)) {
      setActiveSiteId(jobsites[0].id);
    }
  }, [jobsites, activeSiteId]);

  const activeSite =
    jobsites.find((s) => s.id === activeSiteId) || jobsites[0] || null;

  // Live WO selalu ter-update otomatis jika admin mengubah tahapan/foto
  const searchedWo = searchedWoId
    ? workOrders.find((wo) => (wo.id || wo.woNumber) === searchedWoId) || null
    : null;

  const isEn = lang === 'EN';

  const navItems = [
    { href: '#beranda', label: isEn ? 'Home' : 'Beranda' },
    { href: '#profil', label: isEn ? 'Profile' : 'Profil' },
    { href: '#katalog', label: isEn ? 'Catalog' : 'Katalog' },
    { href: '#tracking', label: isEn ? 'WO Tracking' : 'Tracking WO' },
    { href: '#peta', label: isEn ? 'Jobsite Map' : 'Peta Jobsite' },
    { href: '#galeri', label: isEn ? 'Gallery' : 'Galeri' },
    { href: '#berita', label: isEn ? 'News' : 'Berita' },
  ];

  const categories = [
    'Semua',
    ...Array.from(new Set(spareparts.map((sp) => sp.category).filter(Boolean))),
  ];

  const filteredSpareparts = spareparts.filter((sp) => {
    const matchCat =
      selectedCategory === 'Semua' || sp.category === selectedCategory;
    const q = searchPart.toLowerCase();
    const matchSearch =
      !q ||
      (sp.name && sp.name.toLowerCase().includes(q)) ||
      (sp.partNumber && sp.partNumber.toLowerCase().includes(q)) ||
      (sp.unitType && sp.unitType.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  const handleTrackWo = (e) => {
    e.preventDefault();
    const cleaned = woQuery.trim().toLowerCase();
    if (!cleaned) return;

    const found = workOrders.find(
      (wo) =>
        (wo.woNumber && wo.woNumber.toLowerCase() === cleaned) ||
        (wo.id && wo.id.toLowerCase() === cleaned)
    );

    if (found) {
      setSearchedWoId(found.id || found.woNumber);
      setWoNotFound(false);
    } else {
      setSearchedWoId(null);
      setWoNotFound(true);
    }
  };

  const handleRequestSubmit = (e) => {
    e.preventDefault();
    if (!reqForm.companyName || !reqForm.unitModel || !reqForm.complaint) return;

    const maxWoNum = workOrders.reduce((max, item) => {
      const match = String(item.woNumber || item.id || '').match(/(\d+)$/);
      const num = match ? parseInt(match[1], 10) : 0;
      return num > max ? num : max;
    }, 0);

    const nextNumber = String(maxWoNum + 1).padStart(3, '0');
    const newWoNumber = `WO-2026-${nextNumber}`;
    const newReqId = `REQ-${nextNumber}`;
    const nowTime =
      new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }) + ' WITA';

    const newWoItem = {
      id: newWoNumber,
      woNumber: newWoNumber,
      clientName: reqForm.companyName,
      unit: reqForm.unitModel,
      serviceType: reqForm.complaint,
      location: reqForm.location,
      status: 'Menunggu Verifikasi',
      progress: 10,
      isArchived: false,
      usedParts: [],
      trackingHistory: [
        {
          id: `TRK-${Date.now()}`,
          stage: 'Pengajuan Diterima Sistem',
          photo: '',
          updatedAt: nowTime,
        },
      ],
    };

    const newRequestItem = {
      id: newReqId,
      woNumber: newWoNumber,
      clientName: reqForm.companyName,
      picName: reqForm.picName,
      phone: reqForm.phone,
      unitModel: reqForm.unitModel,
      issue: reqForm.complaint,
      location: reqForm.location,
      createdAt: nowTime,
      status: 'Menunggu Verifikasi',
    };

    if (setWorkOrders) {
      setWorkOrders((prev) => [newWoItem, ...prev]);
    }

    if (setServiceRequests) {
      setServiceRequests((prev) => [newRequestItem, ...prev]);
    }

    setSubmittedWo({
      ...newWoItem,
      companyName: reqForm.companyName,
      picName: reqForm.picName,
      phone: reqForm.phone,
    });

    setReqForm({
      companyName: '',
      picName: '',
      phone: '',
      unitModel: '',
      location: 'Jobsite Loa Janan',
      complaint: '',
    });
  };

  const whatsappText = submittedWo
    ? encodeURIComponent(
        `Halo Admin PT Tama Buana Service, saya ${submittedWo.picName || submittedWo.companyName} dari ${submittedWo.companyName} mengajukan Request Service.\nNo. Referensi: ${submittedWo.woNumber}\nUnit: ${submittedWo.unit}\nLokasi: ${submittedWo.location}\nKeluhan: ${submittedWo.serviceType}`
      )
    : '';

  const siteMapUrl = activeSite
    ? `https://www.openstreetmap.org/export/embed.html?bbox=${
        Number(activeSite.lng) - 0.03
      }%2C${Number(activeSite.lat) - 0.02}%2C${
        Number(activeSite.lng) + 0.03
      }%2C${Number(activeSite.lat) + 0.02}&layer=mapnik&marker=${
        activeSite.lat
      }%2C${activeSite.lng}`
    : '';

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
      {/* ================= HEADER & NAVBAR ================= */}
      <header className="sticky top-0 z-50 shadow-md">
        <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <span>📞 (0541) 3456-7890</span>
              <span className="hidden sm:inline">
                ✉️ info@tamabuanaservice.co.id
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center bg-slate-800 rounded overflow-hidden">
                <button
                  type="button"
                  onClick={() => setLang('ID')}
                  className={`px-2 py-0.5 font-semibold cursor-pointer ${
                    lang === 'ID'
                      ? 'bg-[#D90429] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLang('EN')}
                  className={`px-2 py-0.5 font-semibold cursor-pointer ${
                    lang === 'EN'
                      ? 'bg-[#D90429] text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>

              {setCurrentView && (
                <button
                  type="button"
                  onClick={() => setCurrentView('admin')}
                  className="ml-2 px-2.5 py-0.5 bg-slate-800 hover:bg-slate-700 text-amber-400 font-semibold rounded transition cursor-pointer"
                >
                  Admin
                </button>
              )}
            </div>
          </div>
        </div>

        <nav className="bg-[#0B2545] text-white px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <a href="#beranda" className="flex items-center gap-3 shrink-0">
              <div className="bg-white px-2.5 py-1.5 rounded-lg shadow-sm">
                <img
                  src="/images/logo-tbs.png"
                  alt="Logo PT Tama Buana Service"
                  className="h-9 w-auto object-contain"
                />
              </div>
            </a>

            <div className="hidden lg:flex items-center gap-6 text-sm font-medium">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-slate-200 hover:text-amber-400 transition"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden lg:flex items-center gap-3">
              <a
                href="#request-service"
                className="px-4 py-2 bg-[#D90429] hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition shadow"
              >
                Request Service
              </a>
            </div>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden px-3 py-1.5 rounded bg-slate-800 text-white text-sm font-medium"
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          {mobileMenuOpen && (
            <div className="lg:hidden mt-3 pt-3 border-t border-slate-700 space-y-2 pb-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded text-sm text-slate-200 hover:bg-slate-800"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#request-service"
                onClick={() => setMobileMenuOpen(false)}
                className="block text-center mt-2 px-4 py-2 bg-[#D90429] text-white text-sm font-semibold rounded-lg"
              >
                Request Service
              </a>
            </div>
          )}
        </nav>
      </header>

      {/* ================= HERO SECTION ================= */}
      <section
        id="beranda"
        className="bg-gradient-to-br from-[#0B2545] via-slate-900 to-slate-800 text-white py-16 md:py-24 px-4"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-wider uppercase bg-red-600/20 text-red-300 border border-red-500/30 rounded-full">
              {isEn
                ? 'Trusted Heavy Equipment Partner'
                : 'Mitra Pemeliharaan & Perbaikan Alat Berat'}
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
              {isEn
                ? 'Reliable Heavy Equipment Maintenance & Hydraulic Solutions'
                : 'Solusi Perawatan Alat Berat & Sistem Hidrolik Terpercaya'}
            </h1>
            <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
              {isEn
                ? 'PT Tama Buana Service supports mining and industrial operations with certified technicians, real-time work order tracking, and genuine sparepart supply.'
                : 'PT Tama Buana Service mendukung kelancaran operasional pertambangan dan industri melalui teknisi berpengalaman, pemantauan Work Order real-time, serta penyediaan suku cadang berkualitas.'}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#request-service"
                className="px-6 py-3 bg-[#D90429] hover:bg-red-700 text-white font-semibold rounded-xl shadow-lg transition"
              >
                {isEn ? 'Submit Service Request' : 'Form Request Service'}
              </a>
              <a
                href="#tracking"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition"
              >
                {isEn ? 'Track Work Order' : 'Cek Status WO'}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm space-y-4">
            <h2 className="text-lg font-bold text-amber-400">
              {isEn ? 'Operational Highlights' : 'Layanan Utama PT TBS'}
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/70">
                <strong>Hydraulic & Cylinder Overhaul:</strong> Perbaikan pompa
                hidrolik, control valve, dan silinder alat berat.
              </li>
              <li className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/70">
                <strong>Field Service & Maintenance:</strong> Penanganan
                breakdown langsung di area jobsite klien.
              </li>
              <li className="p-3 rounded-xl bg-slate-900/60 border border-slate-700/70">
                <strong>Sparepart Supply:</strong> Katalog suku cadang lengkap
                dengan respon penawaran cepat.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= PROFIL PERUSAHAAN ================= */}
      <section id="profil" className="py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            {isEn ? 'Company Profile' : 'Profil Perusahaan'}
          </h2>
          <p className="text-sm text-slate-500 mt-2">
            Komitmen PT Tama Buana Service dalam menjaga performa armada alat
            berat mitra industri
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="inline-block px-3 py-1 text-xs font-bold bg-blue-100 text-[#0B2545] rounded-full mb-3">
              VISI PERUSAHAAN
            </span>
            <p className="text-slate-700 leading-relaxed text-sm md:text-base">
              {vision ||
                'Menjadi perusahaan jasa pemeliharaan dan perbaikan alat berat terkemuka yang mengutamakan kualitas, keselamatan kerja, dan ketepatan waktu.'}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <span className="inline-block px-3 py-1 text-xs font-bold bg-red-100 text-[#D90429] rounded-full mb-3">
              MISI PERUSAHAAN
            </span>
            <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
              {(mission.length > 0
                ? mission
                : [
                    'Memberikan layanan perawatan dan perbaikan alat berat yang andal dan profesional.',
                    'Menyediakan suku cadang berkualitas sesuai standar operasional industri.',
                    'Membangun kemitraan jangka panjang yang transparan dan terpercaya.',
                  ]
              ).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================= KATALOG SPAREPART (UAT-7.1, 7.2, 7.3) ================= */}
      <section id="katalog" className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
                {isEn ? 'Digital Sparepart Catalog' : 'Katalog Sparepart Digital'}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                Informasi harga bersifat rahasia perusahaan — silakan ajukan
                permintaan penawaran untuk detail harga
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={searchPart}
                onChange={(e) => setSearchPart(e.target.value)}
                placeholder="Cari nama part / part number..."
                className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm bg-white"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredSpareparts.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-8">
              Tidak ada sparepart yang sesuai dengan pencarian.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredSpareparts.map((item) => {
                const stockLabel = item.stock || item.stockStatus || 'Ready Stock';
                return (
                  <div
                    key={item.id}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50 flex flex-col justify-between shadow-sm"
                  >
                    <div>
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-44 object-cover border-b border-slate-200"
                        />
                      )}
                      <div className="p-5">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-200 text-slate-700">
                            {item.category || 'Sparepart'}
                          </span>
                          <span
                            className={`text-xs font-semibold px-2.5 py-0.5 rounded ${
                              stockLabel === 'Pre-Order'
                                ? 'bg-amber-100 text-amber-800'
                                : 'bg-emerald-100 text-emerald-800'
                            }`}
                          >
                            {stockLabel}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 text-base">
                          {item.name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-1">
                          Part Number: <strong>{item.partNumber || '-'}</strong>
                        </p>
                        {item.unitType && (
                          <p className="text-xs text-slate-600 mt-1">
                            Tipe Unit: <strong>{item.unitType}</strong>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-5 py-3 bg-white border-t border-slate-200 flex items-center justify-between">
                      <span className="text-xs italic text-slate-500">
                        Harga: Hubungi Admin
                      </span>
                      <a
                        href="#request-service"
                        className="text-xs font-semibold text-[#D90429] hover:underline"
                      >
                        Tanya Ketersediaan →
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ================= LIVE TRACKING WORK ORDER (UAT-7.6) ================= */}
      <section id="tracking" className="py-16 px-4 max-w-4xl mx-auto w-full">
        <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 text-center">
            {isEn
              ? 'Live Work Order Status Tracking'
              : 'Pelacakan Status Work Order (Live Tracking)'}
          </h2>
          <p className="text-sm text-slate-500 text-center mt-1 mb-6">
            Masukkan nomor Work Order (contoh: <strong>WO-2026-001</strong>)
            untuk memantau progres dan foto bukti pengerjaan unit
          </p>

          <form
            onSubmit={handleTrackWo}
            className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
          >
            <input
              type="text"
              value={woQuery}
              onChange={(e) => setWoQuery(e.target.value)}
              placeholder="Masukkan Nomor WO (misal: WO-2026-001)"
              className="flex-1 px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#0B2545]"
            />
            <button
              type="submit"
              className="px-6 py-2.5 bg-[#0B2545] hover:bg-slate-800 text-white font-semibold rounded-xl text-sm transition cursor-pointer"
            >
              Lacak Status
            </button>
          </form>

          {woNotFound && (
            <div className="mt-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm text-center">
              Nomor Work Order <strong>{woQuery}</strong> tidak ditemukan.
              Periksa kembali nomor WO Anda.
            </div>
          )}

          {searchedWo && (
            <div className="mt-6 p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="text-xs text-slate-500">Nomor WO</span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {searchedWo.woNumber || searchedWo.id}
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                  {searchedWo.status}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm pt-2 border-t border-slate-200">
                <div>
                  <span className="text-xs text-slate-500 block">Unit</span>
                  <strong>{searchedWo.unit || '-'}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">Layanan</span>
                  <strong>{searchedWo.serviceType || '-'}</strong>
                </div>
                <div>
                  <span className="text-xs text-slate-500 block">
                    Lokasi Jobsite
                  </span>
                  <strong>{searchedWo.location || '-'}</strong>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex justify-between text-xs font-medium text-slate-600 mb-1">
                  <span>Progres Pengerjaan</span>
                  <span>{searchedWo.progress ?? 50}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-emerald-600 h-2.5 rounded-full transition-all"
                    style={{ width: `${searchedWo.progress ?? 50}%` }}
                  />
                </div>
              </div>

              {/* Riwayat Tahapan Pengerjaan & Foto Bukti (UAT-7.6) */}
              {(searchedWo.trackingHistory || []).length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-2.5">
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">
                    Riwayat Tahapan & Dokumentasi Lapangan:
                  </p>
                  <div className="space-y-2.5">
                    {searchedWo.trackingHistory.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 bg-white rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div>
                          <p className="font-bold text-slate-900 text-sm">
                            {item.stage}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            Diperbarui: {item.updatedAt}
                          </p>
                        </div>
                        {item.photo && (
                          <img
                            src={item.photo}
                            alt={item.stage}
                            className="h-24 w-36 object-cover rounded-lg border border-slate-300"
                          />
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ================= PETA LOKASI JOBSITE (UAT-7.8) ================= */}
      <section id="peta" className="py-16 px-4 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              {isEn ? 'Interactive Jobsite Map' : 'Peta Sebaran Lokasi Jobsite'}
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Pilih titik operasional untuk melihat lokasi workshop dan area
              jobsite PT Tama Buana Service
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-4 space-y-3 max-h-[380px] overflow-y-auto pr-1">
              {jobsites.map((site) => (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setActiveSiteId(site.id)}
                  className={`w-full text-left p-4 rounded-xl border transition cursor-pointer ${
                    activeSite?.id === site.id
                      ? 'border-[#0B2545] bg-blue-50/60 shadow-sm'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
                  }`}
                >
                  <h3 className="font-bold text-slate-900 text-sm">
                    {site.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{site.region}</p>
                  <p className="text-xs text-slate-700 mt-2">{site.services}</p>
                  <span className="inline-block mt-2 px-2 py-0.5 text-[11px] font-medium bg-emerald-100 text-emerald-800 rounded">
                    {site.status}
                  </span>
                </button>
              ))}
            </div>

            {activeSite && (
              <div className="lg:col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 min-h-[340px] flex flex-col">
                <iframe
                  title={activeSite.name}
                  src={siteMapUrl}
                  className="w-full h-80 border-0 flex-1"
                  loading="lazy"
                />
                <div className="p-3 bg-slate-900 text-white text-xs flex flex-wrap justify-between gap-2">
                  <span>
                    📍 <strong>{activeSite.name}</strong> — {activeSite.region}
                  </span>
                  <span className="text-slate-300">
                    Koordinat: {activeSite.lat}, {activeSite.lng}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= GALERI & BERITA ================= */}
      <section id="galeri" className="py-16 px-4 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">
          {isEn ? 'Project & Workshop Gallery' : 'Galeri Proyek & Workshop'}
        </h2>
        {galleries.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
            {[
              {
                title: 'Overhaul Hydraulic Cylinder PC200',
                desc: 'Perakitan dan pengujian tekanan silinder di Workshop Samarinda.',
              },
              {
                title: 'Field Maintenance Excavator Jobsite',
                desc: 'Pengecekan berkala sistem hidrolik dan undercarriage di lapangan.',
              },
              {
                title: 'Fabrikasi & Reconditioning Komponen',
                desc: 'Proses pengelasan dan presisi komponen alat berat sesuai standar.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm"
              >
                <div className="h-32 rounded-lg bg-gradient-to-tr from-[#0B2545] to-slate-700 flex items-center justify-center text-white text-xs font-semibold mb-3">
                  Dokumentasi Lapangan PT TBS
                </div>
                <h3 className="font-bold text-slate-900 text-sm">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 mt-1">{item.desc}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
            {galleries.map((g, idx) => (
              <div
                key={g.id || idx}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
              >
                {g.img_url || g.image ? (
                  <img
                    src={g.img_url || g.image}
                    alt={g.title}
                    className="w-full h-44 object-cover"
                  />
                ) : null}
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 text-sm">
                    {g.title}
                  </h3>
                  <p className="text-xs text-slate-600 mt-1">
                    {g.description || g.desc_text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div id="berita">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">
            {isEn ? 'Latest News & Updates' : 'Berita & Informasi Terkini'}
          </h2>
          {newsList.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-xl p-5 text-sm text-slate-600">
              PT Tama Buana Service terus meningkatkan standar keselamatan kerja
              (K3) dan kesiapan teknisi lapangan di seluruh area Kalimantan
              Timur.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {newsList.map((n, idx) => (
                <div
                  key={n.id || idx}
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">
                      {n.title}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-3">
                      {n.content || n.desc_text}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedNews(n)}
                    className="mt-4 text-left text-xs font-semibold text-[#0B2545] hover:underline cursor-pointer"
                  >
                    Baca Selengkapnya →
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= FORM REQUEST SERVICE ================= */}
      <section
        id="request-service"
        className="py-16 px-4 bg-slate-900 text-white"
      >
        <div className="max-w-3xl mx-auto bg-white text-slate-800 rounded-2xl p-6 md:p-8 shadow-xl">
          <h2 className="text-2xl font-bold text-slate-900">
            {isEn ? 'Online Service Request' : 'Form Pengajuan Request Service'}
          </h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Isi detail unit dan kendala lapangan untuk mendapatkan nomor Work
            Order serta konfirmasi tim teknis
          </p>

          {submittedWo && (
            <div className="mb-6 p-4 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-sm space-y-2">
              <p className="font-bold">
                ✅ Pengajuan Service Berhasil Dicatat!
              </p>
              <p>
                Nomor Referensi Work Order Anda:{' '}
                <strong className="text-base">{submittedWo.woNumber}</strong>
              </p>
              <a
                href={`https://wa.me/6281234567890?text=${whatsappText}`}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg"
              >
                Kirim Notifikasi ke WhatsApp Admin
              </a>
            </div>
          )}

          <form onSubmit={handleRequestSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Perusahaan *
                </label>
                <input
                  type="text"
                  required
                  value={reqForm.companyName}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, companyName: e.target.value })
                  }
                  placeholder="PT Mitra Tambang"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama PIC / Kontak
                </label>
                <input
                  type="text"
                  value={reqForm.picName}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, picName: e.target.value })
                  }
                  placeholder="Budi Santoso"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Model / Tipe Unit Alat Berat *
                </label>
                <input
                  type="text"
                  required
                  value={reqForm.unitModel}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, unitModel: e.target.value })
                  }
                  placeholder="Excavator Komatsu PC200-8"
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Lokasi Jobsite
                </label>
                <input
                  type="text"
                  value={reqForm.location}
                  onChange={(e) =>
                    setReqForm({ ...reqForm, location: e.target.value })
                  }
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Deskripsi Kerusakan / Kebutuhan Servis *
              </label>
              <textarea
                rows={3}
                required
                value={reqForm.complaint}
                onChange={(e) =>
                  setReqForm({ ...reqForm, complaint: e.target.value })
                }
                placeholder="Jelaskan kendala unit atau sparepart yang dibutuhkan..."
                className="w-full px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#D90429] hover:bg-red-700 text-white font-semibold rounded-xl transition cursor-pointer"
            >
              Kirim Permintaan Servis
            </button>
          </form>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-[#0B2545] text-slate-300 border-t border-slate-800 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="bg-white px-3 py-2 rounded-lg inline-block mb-4 shadow-sm">
              <img
                src="/images/logo-tbs.png"
                alt="Logo PT Tama Buana Service"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              PT Tama Buana Service menyediakan layanan perawatan, perbaikan
              alat berat, overhaul hidrolik, dan penyediaan suku cadang
              terpercaya di Kalimantan Timur.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-3">
              Navigasi Cepat
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#beranda" className="hover:text-amber-400 transition">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#profil" className="hover:text-amber-400 transition">
                  Profil Perusahaan
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-amber-400 transition">
                  Katalog Sparepart
                </a>
              </li>
              <li>
                <a href="#tracking" className="hover:text-amber-400 transition">
                  Tracking Work Order
                </a>
              </li>
              <li>
                <a href="#peta" className="hover:text-amber-400 transition">
                  Peta Jobsite
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold text-base mb-3">
              Kontak & Workshop
            </h3>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>📍 Samarinda, Kalimantan Timur, Indonesia</li>
              <li>📞 (0541) 3456-7890</li>
              <li>✉️ info@tamabuanaservice.co.id</li>
              <li>🕒 Senin - Sabtu: 08.00 - 17.00 WITA</li>
            </ul>
            {setCurrentView && (
              <button
                type="button"
                onClick={() => setCurrentView('admin')}
                className="mt-4 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-amber-400 text-xs font-semibold rounded transition cursor-pointer"
              >
                Portal Admin CMS
              </button>
            )}
          </div>
        </div>

        <div className="bg-slate-950 py-4 px-4 text-center text-xs text-slate-400">
          © {new Date().getFullYear()} PT Tama Buana Service. All rights
          reserved.
        </div>
      </footer>

      {/* Modal Detail Berita */}
      {selectedNews && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4">
            <h3 className="text-xl font-bold text-slate-900">
              {selectedNews.title}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {selectedNews.content || selectedNews.desc_text}
            </p>
            <div className="text-right">
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}