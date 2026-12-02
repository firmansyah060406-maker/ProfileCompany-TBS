import React, { useState } from 'react';
import { ADMIN_MENUS, canAccessMenu } from '../../config/authConfig';
import SparepartTab from './components/SparepartTab';
import WorkOrderTab from './components/WorkOrderTab';
import GalleryTab from './components/GalleryTab';
import NewsTab from './components/NewsTab';
import ProfileTab from './components/ProfileTab';

export default function AdminPage({
  currentUser,
  onLogout,
  onBackToPublic,
  vision,
  setVision,
  mission,
  setMission,
  spareparts = [],
  setSpareparts,
  galleries = [],
  setGalleries,
  newsList = [],
  setNewsList,
  workOrders = [],
  setWorkOrders,
  serviceRequests = [],
  setServiceRequests,
  jobsites = [],
  setJobsites,
  onDataChange,
}) {
  const initialMenu =
    currentUser?.allowedMenus?.[0] || ADMIN_MENUS[0].key;
  const [activeMenu, setActiveMenu] = useState(initialMenu);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // State UAT-7.4: Detail & Verifikasi Request Service
  const [selectedRequest, setSelectedRequest] = useState(null);

  // State UAT-7.8: Plotting Titik Jobsite
  const [isAddSiteOpen, setIsAddSiteOpen] = useState(false);
  const [siteForm, setSiteForm] = useState({
    name: '',
    region: '',
    lat: '-0.5542',
    lng: '117.1215',
    services: 'Field Maintenance & Hydraulic Service',
    status: 'Aktif Beroperasi',
  });

  const hasPermission = canAccessMenu(currentUser, activeMenu);
  const currentMenuObj = ADMIN_MENUS.find((m) => m.key === activeMenu);

  const handleUpdateRequestStatus = (reqItem, newStatus) => {
    if (setServiceRequests) {
      setServiceRequests((prev) =>
        prev.map((req) =>
          req.id === reqItem.id ? { ...req, status: newStatus } : req
        )
      );
    }

    if (selectedRequest && selectedRequest.id === reqItem.id) {
      setSelectedRequest({ ...reqItem, status: newStatus });
    }

    if (setWorkOrders && reqItem.woNumber) {
      setWorkOrders((prev) =>
        prev.map((wo) =>
          (wo.woNumber || wo.id) === reqItem.woNumber
            ? {
                ...wo,
                status:
                  newStatus === 'Diverifikasi' || newStatus === 'Diproses'
                    ? 'Dalam Pengerjaan'
                    : newStatus,
                progress:
                  newStatus === 'Diproses'
                    ? 40
                    : newStatus === 'Diverifikasi'
                    ? 25
                    : 0,
              }
            : wo
        )
      );
    }
  };

  // UAT-7.8: Simpan titik lokasi jobsite baru ke peta
  const handleAddJobsite = (e) => {
    e.preventDefault();
    const parsedLat = parseFloat(siteForm.lat);
    const parsedLng = parseFloat(siteForm.lng);
    if (!siteForm.name.trim() || Number.isNaN(parsedLat) || Number.isNaN(parsedLng)) {
      return;
    }

    const newSite = {
      id: `site-${Date.now()}`,
      name: siteForm.name.trim(),
      region: siteForm.region.trim() || 'Kalimantan Timur',
      lat: parsedLat,
      lng: parsedLng,
      services: siteForm.services.trim() || 'Maintenance Alat Berat',
      status: siteForm.status,
    };

    if (setJobsites) {
      setJobsites((prev) => [...prev, newSite]);
    }

    setSiteForm({
      name: '',
      region: '',
      lat: '-0.5542',
      lng: '117.1215',
      services: 'Field Maintenance & Hydraulic Service',
      status: 'Aktif Beroperasi',
    });
    setIsAddSiteOpen(false);
  };

  const handleExportCSV = () => {
    const headers = [
      'No WO',
      'Klien',
      'Unit / Alat Berat',
      'Jenis Layanan',
      'Jobsite',
      'Status',
    ];
    const rows = workOrders.map((wo) => [
      wo.woNumber || wo.id,
      wo.clientName || '-',
      wo.unit || '-',
      wo.serviceType || '-',
      wo.location || '-',
      wo.status || '-',
    ]);
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers, ...rows].map((e) => e.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'Laporan_Operasional_PT_TBS.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const previewLat = parseFloat(siteForm.lat) || -0.5021;
  const previewLng = parseFloat(siteForm.lng) || 117.1537;
  const previewMapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${
    previewLng - 0.03
  }%2C${previewLat - 0.02}%2C${previewLng + 0.03}%2C${
    previewLat + 0.02
  }&layer=mapnik&marker=${previewLat}%2C${previewLng}`;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col md:flex-row">
      {/* Header Mobile */}
      <div className="md:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="bg-white px-2 py-1 rounded">
            <img
              src="/images/logo-tbs.png"
              alt="Logo PT TBS"
              className="h-6 w-auto object-contain"
            />
          </div>
          <span className="font-bold text-amber-400 text-sm">CMS PT TBS</span>
        </div>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="px-3 py-1.5 bg-slate-800 rounded text-sm"
        >
          {mobileMenuOpen ? 'Tutup' : 'Menu'}
        </button>
      </div>

      {/* Sidebar Navigasi Admin */}
      <aside
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } md:flex md:w-64 bg-slate-900 text-white flex-col justify-between shrink-0`}
      >
        <div>
          <div className="p-5 border-b border-slate-800">
            <div className="bg-white px-3 py-2 rounded-lg inline-block mb-3 shadow-sm">
              <img
                src="/images/logo-tbs.png"
                alt="Logo PT Tama Buana Service"
                className="h-9 w-auto object-contain"
              />
            </div>
            <h2 className="text-lg font-bold text-amber-400">CMS PT TBS</h2>
            <p className="text-xs text-slate-300 mt-0.5">{currentUser?.name}</p>
            <span className="inline-block mt-1.5 px-2.5 py-0.5 text-[11px] font-medium bg-slate-800 text-amber-300 rounded">
              {currentUser?.roleLabel}
            </span>
          </div>

          <nav className="p-3 space-y-1">
            {ADMIN_MENUS.map((menu) => {
              const isAllowed = canAccessMenu(currentUser, menu.key);
              const isActive = activeMenu === menu.key;

              return (
                <button
                  key={menu.key}
                  type="button"
                  onClick={() => {
                    setActiveMenu(menu.key);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-amber-600 text-white'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  <span>{menu.label}</span>
                  {!isAllowed && (
                    <span
                      title="Menu di luar hak akses peran Anda"
                      className="text-xs opacity-75"
                    >
                      🔒
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-slate-800 space-y-2">
          {onBackToPublic && (
            <button
              type="button"
              onClick={onBackToPublic}
              className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium rounded-lg transition cursor-pointer"
            >
              Lihat Website Publik
            </button>
          )}
          <button
            type="button"
            onClick={onLogout}
            className="w-full py-2.5 px-4 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </aside>

      {/* Area Konten Utama */}
      <main className="flex-1 p-5 md:p-8 overflow-x-auto">
        <header className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {currentMenuObj?.label || 'Dashboard Admin'}
            </h1>
            <p className="text-sm text-slate-500">
              Panel Operasional PT Tama Buana Service
            </p>
          </div>
          <div className="text-xs text-slate-600 bg-white px-3 py-1.5 rounded-lg border border-slate-200">
            Akun aktif: <strong>{currentUser?.email}</strong>
          </div>
        </header>

        {/* UAT-6.5: Pengecekan Pembagian Hak Akses */}
        {!hasPermission ? (
          <div
            role="alert"
            className="bg-white border-2 border-red-300 rounded-2xl p-8 text-center max-w-lg mx-auto mt-8 shadow-sm"
          >
            <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
              !
            </div>
            <h2 className="text-xl font-bold text-red-700 mb-2">
              Akses Ditolak
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Peran <strong>{currentUser?.roleLabel}</strong> tidak memiliki
              wewenang untuk membuka menu{' '}
              <strong>{currentMenuObj?.label}</strong>.
            </p>
            <button
              type="button"
              onClick={() => setActiveMenu(initialMenu)}
              className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg cursor-pointer"
            >
              Kembali ke Menu yang Diizinkan
            </button>
          </div>
        ) : (
          <div>
            {/* 1. PENGELOLAAN KATALOG (UAT-7.1, 7.2, 7.3) */}
            {activeMenu === 'katalog' && (
              <SparepartTab
                spareparts={spareparts}
                setSpareparts={setSpareparts}
              />
            )}

            {/* 2. REQUEST SERVICE (UAT-7.4 Detail Lengkap & Verifikasi / Diproses) */}
            {activeMenu === 'request' && (
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                  <h2 className="text-lg font-bold text-slate-800 mb-4">
                    Daftar Request Service Masuk ({serviceRequests.length})
                  </h2>
                  {serviceRequests.length === 0 ? (
                    <p className="text-sm text-slate-500">
                      Belum ada permintaan servis baru dari klien.
                    </p>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm text-left border-collapse">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                            <th className="p-3">ID / No WO</th>
                            <th className="p-3">Perusahaan / PIC</th>
                            <th className="p-3">Unit & Keluhan</th>
                            <th className="p-3">Lokasi Jobsite</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Aksi</th>
                          </tr>
                        </thead>
                        <tbody>
                          {serviceRequests.map((req) => (
                            <tr
                              key={req.id}
                              className="border-b border-slate-100 hover:bg-slate-50"
                            >
                              <td className="p-3 font-medium">
                                <div>{req.id}</div>
                                {req.woNumber && (
                                  <span className="text-xs text-slate-500">
                                    {req.woNumber}
                                  </span>
                                )}
                              </td>
                              <td className="p-3">{req.clientName}</td>
                              <td className="p-3">{req.issue}</td>
                              <td className="p-3">{req.location}</td>
                              <td className="p-3">
                                <span
                                  className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                    req.status === 'Diverifikasi' ||
                                    req.status === 'Diproses'
                                      ? 'bg-emerald-100 text-emerald-800'
                                      : req.status === 'Ditolak'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-amber-100 text-amber-800'
                                  }`}
                                >
                                  {req.status}
                                </span>
                              </td>
                              <td className="p-3 space-x-2 whitespace-nowrap">
                                <button
                                  type="button"
                                  onClick={() => setSelectedRequest(req)}
                                  className="px-3 py-1 bg-[#0B2545] hover:bg-slate-800 text-white rounded text-xs font-medium cursor-pointer"
                                >
                                  Buka Detail
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleUpdateRequestStatus(
                                      req,
                                      'Diverifikasi'
                                    )
                                  }
                                  className="px-3 py-1 bg-emerald-600 text-white rounded text-xs font-medium hover:bg-emerald-700 cursor-pointer"
                                >
                                  Verifikasi
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                {/* Panel Detail Pengajuan Request Service (UAT-7.4) */}
                {selectedRequest && (
                  <div className="bg-white rounded-xl border-2 border-[#0B2545]/30 p-6 shadow-md space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                      <div>
                        <span className="text-xs font-semibold text-slate-500 uppercase">
                          Detail Pengajuan Request Service
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">
                          {selectedRequest.id} — {selectedRequest.clientName}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(null)}
                        className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Tutup ✕
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Nomor Referensi WO
                        </span>
                        <strong>{selectedRequest.woNumber || '-'}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          PIC / Kontak
                        </span>
                        <strong>
                          {selectedRequest.picName || selectedRequest.clientName}{' '}
                          {selectedRequest.phone ? `(${selectedRequest.phone})` : ''}
                        </strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Lokasi Jobsite
                        </span>
                        <strong>{selectedRequest.location}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Model Unit
                        </span>
                        <strong>{selectedRequest.unitModel || '-'}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Waktu Pengajuan
                        </span>
                        <strong>{selectedRequest.createdAt || 'Hari ini'}</strong>
                      </div>
                      <div>
                        <span className="text-xs text-slate-500 block">
                          Status Saat Ini
                        </span>
                        <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          {selectedRequest.status}
                        </span>
                      </div>
                    </div>

                    <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-sm">
                      <span className="text-xs font-semibold text-slate-500 block mb-1">
                        Deskripsi Keluhan / Permintaan:
                      </span>
                      <p className="text-slate-800">{selectedRequest.issue}</p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateRequestStatus(
                            selectedRequest,
                            'Diverifikasi'
                          )
                        }
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Tandai Diverifikasi
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateRequestStatus(selectedRequest, 'Diproses')
                        }
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Tandai Diproses
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          handleUpdateRequestStatus(selectedRequest, 'Ditolak')
                        }
                        className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Tolak Pengajuan
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 3. TRACKING WORK ORDER (UAT-7.5, 7.6, 7.7, 7.9) */}
            {activeMenu === 'tracking' && (
              <WorkOrderTab
                workOrders={workOrders}
                setWorkOrders={setWorkOrders}
                spareparts={spareparts}
              />
            )}

            {/* 4. PETA JOBSITE (UAT-7.8 Plotting Titik Jobsite Baru) */}
            {activeMenu === 'peta' && (
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">
                      Sebaran Lokasi Jobsite Aktif PT TBS ({jobsites.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Titik lokasi yang ditambahkan di sini otomatis muncul pada
                      peta publik
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsAddSiteOpen(!isAddSiteOpen)}
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    + Tambah Titik
                  </button>
                </div>

                {/* Form Tambah Titik Jobsite (UAT-7.8) */}
                {isAddSiteOpen && (
                  <form
                    onSubmit={handleAddJobsite}
                    className="p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
                  >
                    <h3 className="font-bold text-slate-800 text-sm">
                      Plotting Titik Lokasi Jobsite Baru
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Nama Jobsite *
                        </label>
                        <input
                          type="text"
                          required
                          value={siteForm.name}
                          onChange={(e) =>
                            setSiteForm({ ...siteForm, name: e.target.value })
                          }
                          placeholder="Jobsite Muara Badak"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Wilayah / Kabupaten
                        </label>
                        <input
                          type="text"
                          value={siteForm.region}
                          onChange={(e) =>
                            setSiteForm({ ...siteForm, region: e.target.value })
                          }
                          placeholder="Kutai Kartanegara, Kaltim"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Latitude *
                        </label>
                        <input
                          type="number"
                          step="any"
                          required
                          value={siteForm.lat}
                          onChange={(e) =>
                            setSiteForm({ ...siteForm, lat: e.target.value })
                          }
                          placeholder="-0.5542"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Longitude *
                        </label>
                        <input
                          type="number"
                          step="any"
                          required
                          value={siteForm.lng}
                          onChange={(e) =>
                            setSiteForm({ ...siteForm, lng: e.target.value })
                          }
                          placeholder="117.1215"
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Fokus Layanan / Unit
                        </label>
                        <input
                          type="text"
                          value={siteForm.services}
                          onChange={(e) =>
                            setSiteForm({
                              ...siteForm,
                              services: e.target.value,
                            })
                          }
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Pilih Preset Koordinat Cepat
                        </label>
                        <select
                          onChange={(e) => {
                            const [latVal, lngVal] = e.target.value.split(',');
                            if (latVal && lngVal) {
                              setSiteForm((prev) => ({
                                ...prev,
                                lat: latVal,
                                lng: lngVal,
                              }));
                            }
                          }}
                          className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                        >
                          <option value="-0.5542,117.1215">
                            Palaran, Samarinda (-0.5542, 117.1215)
                          </option>
                          <option value="-0.4215,116.9812">
                            Tenggarong, Kutai Kartanegara (-0.4215, 116.9812)
                          </option>
                          <option value="-0.3125,117.4120">
                            Muara Badak (-0.3125, 117.4120)
                          </option>
                          <option value="0.1328,117.4855">
                            Bontang, Kalimantan Timur (0.1328, 117.4855)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="rounded-lg overflow-hidden border border-slate-300">
                      <iframe
                        title="Preview Titik Jobsite"
                        src={previewMapUrl}
                        className="w-full h-48 border-0"
                      />
                    </div>

                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setIsAddSiteOpen(false)}
                        className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        type="submit"
                        className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                      >
                        Simpan
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {jobsites.map((item) => (
                    <div
                      key={item.id}
                      className="p-4 border border-slate-200 rounded-xl bg-slate-50"
                    >
                      <h3 className="font-semibold text-slate-900 text-sm">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {item.region}
                      </p>
                      <p className="text-xs text-slate-600 mt-1.5">
                        {item.services}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Koordinat: {item.lat}, {item.lng}
                      </p>
                      <span className="inline-block mt-2 px-2.5 py-0.5 text-xs font-medium bg-emerald-100 text-emerald-800 rounded">
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. LAPORAN OPERASIONAL */}
            {activeMenu === 'laporan' && (
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-slate-200">
                  <div className="flex items-center gap-3.5">
                    <img
                      src="/images/logo-tbs.png"
                      alt="Logo PT Tama Buana Service"
                      className="h-12 w-auto object-contain"
                    />
                    <div>
                      <h2 className="text-lg font-bold text-slate-800">
                        Laporan Operasional PT Tama Buana Service
                      </h2>
                      <p className="text-sm text-slate-500">
                        Rekapitulasi Work Order & Katalog Sparepart
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleExportCSV}
                      className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg cursor-pointer"
                    >
                      Unduh Excel / CSV
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded-lg cursor-pointer"
                    >
                      Cetak PDF
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Total Work Order</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {workOrders.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Item Katalog</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {spareparts.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Request Masuk</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {serviceRequests.length}
                    </p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <p className="text-xs text-slate-500">Titik Jobsite</p>
                    <p className="text-2xl font-bold text-slate-900 mt-1">
                      {jobsites.length}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* 6. GALERI & BERITA */}
            {activeMenu === 'konten' && (
              <div className="space-y-6">
                <NewsTab
                  newsList={newsList}
                  setNewsList={setNewsList}
                  onDataChange={onDataChange}
                />
                <GalleryTab
                  galleries={galleries}
                  setGalleries={setGalleries}
                  onDataChange={onDataChange}
                />
              </div>
            )}

            {/* 7. PROFIL PERUSAHAAN */}
            {activeMenu === 'profil' && (
              <ProfileTab
                vision={vision}
                setVision={setVision}
                mission={mission}
                setMission={setMission}
                onDataChange={onDataChange}
              />
            )}
          </div>
        )}
      </main>
    </div>
  );
}