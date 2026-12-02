import React, { useState } from 'react';

const WORK_STAGES = [
  { label: 'Inspeksi & Analisis Awal', progress: 20, status: 'Dalam Pengerjaan' },
  { label: 'Pembongkaran Komponen', progress: 40, status: 'Dalam Pengerjaan' },
  { label: 'Penggantian Suku Cadang', progress: 65, status: 'Dalam Pengerjaan' },
  { label: 'Perakitan & Kalibrasi', progress: 85, status: 'Dalam Pengerjaan' },
  { label: 'Pengecekan Akhir (QC)', progress: 95, status: 'Dalam Pengerjaan' },
  { label: 'Selesai & Siap Operasi', progress: 100, status: 'Selesai' },
];

export default function WorkOrderTab({
  workOrders = [],
  setWorkOrders,
  spareparts = [],
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('active'); // 'active' | 'archived'
  const [selectedWoId, setSelectedWoId] = useState(null);

  // State UAT-7.5: Catat Sparepart pada WO
  const [selectedPartId, setSelectedPartId] = useState('');
  const [partQty, setPartQty] = useState(1);

  // State UAT-7.6 & UAT-7.7: Perbarui Tracking & Foto Bukti
  const [stageInput, setStageInput] = useState(WORK_STAGES[0].label);
  const [photoPreview, setPhotoPreview] = useState('');
  const [photoError, setPhotoError] = useState('');
  const [invalidFilePicked, setInvalidFilePicked] = useState(false);
  const [saveSuccessMsg, setSaveSuccessMsg] = useState('');

  const selectedWo = workOrders.find(
    (wo) => (wo.id || wo.woNumber) === selectedWoId
  );

  const visibleOrders = workOrders.filter((wo) => {
    const isArchived = Boolean(wo.isArchived);
    if (viewMode === 'active' && isArchived) return false;
    if (viewMode === 'archived' && !isArchived) return false;

    const q = searchTerm.toLowerCase();
    if (!q) return true;
    return (
      String(wo.woNumber || wo.id || '').toLowerCase().includes(q) ||
      String(wo.clientName || '').toLowerCase().includes(q) ||
      String(wo.unit || '').toLowerCase().includes(q)
    );
  });

  const activeCount = workOrders.filter((w) => !w.isArchived).length;
  const archivedCount = workOrders.filter((w) => Boolean(w.isArchived)).length;

  const openWoDetail = (wo) => {
    setSelectedWoId(wo.id || wo.woNumber);
    setSelectedPartId(spareparts[0]?.id || '');
    setPartQty(1);
    setStageInput(WORK_STAGES[0].label);
    setPhotoPreview('');
    setPhotoError('');
    setInvalidFilePicked(false);
    setSaveSuccessMsg('');
  };

  // UAT-7.5: Simpan pencatatan sparepart yang digunakan pada WO
  const handleAddUsedPart = (e) => {
    e.preventDefault();
    if (!selectedWo || !selectedPartId || Number(partQty) < 1) return;

    const partObj = spareparts.find((p) => p.id === selectedPartId);
    if (!partObj) return;

    const newUsedPart = {
      id: `UP-${Date.now()}`,
      partNumber: partObj.partNumber,
      name: partObj.name,
      qty: Number(partQty),
    };

    setWorkOrders((prev) =>
      prev.map((wo) =>
        (wo.id || wo.woNumber) === (selectedWo.id || selectedWo.woNumber)
          ? { ...wo, usedParts: [...(wo.usedParts || []), newUsedPart] }
          : wo
      )
    );

    setPartQty(1);
    setSaveSuccessMsg('Suku cadang berhasil dicatat pada detail WO.');
  };

  // UAT-7.7: Validasi file unggahan (tolak dokumen / non-gambar)
  const handleTrackingFileChange = (e) => {
    setPhotoError('');
    setSaveSuccessMsg('');
    const file = e.target.files?.[0];
    if (!file) {
      setInvalidFilePicked(false);
      setPhotoPreview('');
      return;
    }

    const isValidImage =
      file.type.startsWith('image/') &&
      /\.(jpg|jpeg|png|webp|gif)$/i.test(file.name);

    if (!isValidImage) {
      setInvalidFilePicked(true);
      setPhotoPreview('');
      setPhotoError(
        'Format berkas tidak valid! Foto progres unit harus berformat gambar (JPG, PNG, atau WEBP).'
      );
      return;
    }

    setInvalidFilePicked(false);
    const reader = new FileReader();
    reader.onload = () => {
      setPhotoPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // UAT-7.6: Simpan tahapan pengerjaan, foto bukti, dan waktu pembaruan
  const handleSaveTracking = (e) => {
    e.preventDefault();
    if (!selectedWo) return;

    if (invalidFilePicked) {
      setPhotoError(
        'Berkas ditolak! Foto progres unit harus berformat gambar (JPG, PNG, atau WEBP).'
      );
      return;
    }

    const matchedStage =
      WORK_STAGES.find((s) => s.label === stageInput) || WORK_STAGES[0];
    const nowFormatted = new Date().toLocaleString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }) + ' WITA';

    const newEntry = {
      id: `TRK-${Date.now()}`,
      stage: stageInput,
      photo: photoPreview,
      updatedAt: nowFormatted,
    };

    setWorkOrders((prev) =>
      prev.map((wo) =>
        (wo.id || wo.woNumber) === (selectedWo.id || selectedWo.woNumber)
          ? {
              ...wo,
              status: matchedStage.status,
              progress: matchedStage.progress,
              trackingHistory: [newEntry, ...(wo.trackingHistory || [])],
            }
          : wo
      )
    );

    setPhotoPreview('');
    setSaveSuccessMsg(
      'Tahapan pengerjaan dan foto bukti tersimpan serta tampil di Live Tracking klien.'
    );
  };

  // UAT-7.9: Arsipkan WO yang sudah selesai
  const handleArchiveWo = (woId, archiveState) => {
    setWorkOrders((prev) =>
      prev.map((wo) =>
        (wo.id || wo.woNumber) === woId
          ? { ...wo, isArchived: archiveState }
          : wo
      )
    );
    if (selectedWoId === woId) {
      setSelectedWoId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('active')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                viewMode === 'active'
                  ? 'bg-amber-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              WO Aktif ({activeCount})
            </button>
            <button
              type="button"
              onClick={() => setViewMode('archived')}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${
                viewMode === 'archived'
                  ? 'bg-slate-800 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              Arsip WO ({archivedCount})
            </button>
          </div>

          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari Nomor WO / Klien / Unit..."
            className="w-full md:w-72 px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="p-3">Nomor WO</th>
                <th className="p-3">Klien</th>
                <th className="p-3">Unit & Layanan</th>
                <th className="p-3">Status & Progres</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {visibleOrders.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-6 text-center text-slate-500">
                    {viewMode === 'active'
                      ? 'Belum ada Work Order aktif.'
                      : 'Belum ada Work Order di arsip.'}
                  </td>
                </tr>
              ) : (
                visibleOrders.map((wo) => {
                  const rowId = wo.id || wo.woNumber;
                  return (
                    <tr
                      key={rowId}
                      className="border-b border-slate-100 hover:bg-slate-50"
                    >
                      <td className="p-3 font-bold text-slate-900">
                        {wo.woNumber || wo.id}
                      </td>
                      <td className="p-3">{wo.clientName || '-'}</td>
                      <td className="p-3">
                        <div className="font-medium text-slate-800">
                          {wo.unit}
                        </div>
                        <div className="text-xs text-slate-500">
                          {wo.location}
                        </div>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                            wo.status === 'Selesai'
                              ? 'bg-emerald-100 text-emerald-800'
                              : 'bg-amber-100 text-amber-800'
                          }`}
                        >
                          {wo.status} ({wo.progress ?? 0}%)
                        </span>
                      </td>
                      <td className="p-3 space-x-2 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => openWoDetail(wo)}
                          className="px-3 py-1 bg-[#0B2545] hover:bg-slate-800 text-white rounded text-xs font-medium cursor-pointer"
                        >
                          Detail & Tracking
                        </button>

                        {/* UAT-7.9: Tombol Arsipkan khusus WO berstatus Selesai */}
                        {!wo.isArchived && wo.status === 'Selesai' && (
                          <button
                            type="button"
                            onClick={() => handleArchiveWo(rowId, true)}
                            className="px-3 py-1 bg-slate-700 hover:bg-slate-900 text-white rounded text-xs font-medium cursor-pointer"
                          >
                            Arsipkan
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Panel Detail WO: Catat Sparepart (UAT-7.5) & Update Tracking + Foto (UAT-7.6 & 7.7) */}
      {selectedWo && (
        <div className="bg-white rounded-xl border-2 border-amber-500/40 p-6 shadow-md space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <span className="text-xs font-semibold text-amber-700 uppercase">
                Detail & Pembaruan Progres WO
              </span>
              <h3 className="text-xl font-bold text-slate-900">
                {selectedWo.woNumber} — {selectedWo.unit}
              </h3>
              <p className="text-xs text-slate-500">
                Klien: {selectedWo.clientName} | Lokasi: {selectedWo.location}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedWoId(null)}
              className="px-3 py-1.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-semibold rounded-lg cursor-pointer"
            >
              Tutup Detail ✕
            </button>
          </div>

          {saveSuccessMsg && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-medium">
              ✅ {saveSuccessMsg}
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* KOLOM KIRI: UAT-7.5 Catat Sparepart pada WO */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">
                1. Catat Penggunaan Sparepart pada WO
              </h4>

              <form onSubmit={handleAddUsedPart} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pilih Suku Cadang
                  </label>
                  <select
                    value={selectedPartId}
                    onChange={(e) => setSelectedPartId(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    {spareparts.map((sp) => (
                      <option key={sp.id} value={sp.id}>
                        {sp.partNumber} - {sp.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-end gap-2">
                  <div className="w-28">
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Jumlah
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={partQty}
                      onChange={(e) => setPartQty(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                  >
                    Simpan
                  </button>
                </div>
              </form>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  Suku Cadang Tercatat ({(selectedWo.usedParts || []).length}):
                </p>
                {(selectedWo.usedParts || []).length === 0 ? (
                  <p className="text-xs text-slate-500">
                    Belum ada suku cadang yang dicatat pada WO ini.
                  </p>
                ) : (
                  <ul className="space-y-1.5 text-xs">
                    {(selectedWo.usedParts || []).map((up) => (
                      <li
                        key={up.id}
                        className="p-2.5 bg-white border border-slate-200 rounded-lg flex justify-between"
                      >
                        <span>
                          <strong>{up.partNumber}</strong> — {up.name}
                        </span>
                        <span className="font-bold text-slate-900">
                          {up.qty} Unit
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            {/* KOLOM KANAN: UAT-7.6 & UAT-7.7 Update Tahapan & Foto Bukti */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <h4 className="font-bold text-slate-900 text-sm">
                2. Perbarui Tahapan Pengerjaan & Foto Bukti
              </h4>

              <form onSubmit={handleSaveTracking} className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Tahapan Pengerjaan
                  </label>
                  <select
                    value={stageInput}
                    onChange={(e) => setStageInput(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg text-xs bg-white"
                  >
                    {WORK_STAGES.map((st) => (
                      <option key={st.label} value={st.label}>
                        {st.label} ({st.progress}%)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Unggah Foto Progres Unit (JPG / PNG / WEBP)
                  </label>
                  <input
                    type="file"
                    onChange={handleTrackingFileChange}
                    className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-800 file:text-white file:cursor-pointer"
                  />
                </div>

                {photoError && (
                  <div
                    role="alert"
                    className="p-2.5 rounded-lg bg-red-50 border border-red-300 text-red-700 text-xs font-semibold"
                  >
                    ⚠️ {photoError}
                  </div>
                )}

                {photoPreview && (
                  <img
                    src={photoPreview}
                    alt="Preview Progres"
                    className="h-24 w-auto rounded-lg border border-slate-300 object-cover"
                  />
                )}

                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
                >
                  Simpan
                </button>
              </form>

              <div className="space-y-2 pt-2 border-t border-slate-200">
                <p className="text-xs font-semibold text-slate-700">
                  Riwayat Pembaruan Tracking:
                </p>
                {(selectedWo.trackingHistory || []).map((tr) => (
                  <div
                    key={tr.id}
                    className="p-2.5 bg-white border border-slate-200 rounded-lg flex items-center justify-between gap-3 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-800">{tr.stage}</p>
                      <p className="text-[11px] text-slate-500">
                        {tr.updatedAt}
                      </p>
                    </div>
                    {tr.photo && (
                      <img
                        src={tr.photo}
                        alt={tr.stage}
                        className="h-12 w-16 rounded object-cover border border-slate-200"
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}