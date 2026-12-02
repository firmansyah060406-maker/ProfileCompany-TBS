import React, { useState } from 'react';

export default function SparepartTab({ spareparts = [], setSpareparts }) {
  const [search, setSearch] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [photoError, setPhotoError] = useState('');

  const [form, setForm] = useState({
    partNumber: '',
    name: '',
    unitType: '',
    category: 'Hydraulic System',
    stock: 'Ready Stock',
    image: '',
  });

  const filteredParts = spareparts.filter((item) => {
    const q = search.toLowerCase();
    if (!q) return true;
    return (
      String(item.partNumber || '').toLowerCase().includes(q) ||
      String(item.name || '').toLowerCase().includes(q) ||
      String(item.unitType || '').toLowerCase().includes(q)
    );
  });

  const handleOpenAdd = () => {
    setEditingId(null);
    setPhotoError('');
    setForm({
      partNumber: '',
      name: '',
      unitType: '',
      category: 'Hydraulic System',
      stock: 'Ready Stock',
      image: '',
    });
    setIsFormOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setPhotoError('');
    setForm({
      partNumber: item.partNumber || '',
      name: item.name || '',
      unitType: item.unitType || '',
      category: item.category || 'Hydraulic System',
      stock: item.stock || 'Ready Stock',
      image: item.image || '',
    });
    setIsFormOpen(true);
  };

  const handlePhotoUpload = (e) => {
    setPhotoError('');
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setPhotoError('Berkas tidak valid. Foto sparepart harus berformat gambar (JPG/PNG/WEBP).');
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!form.partNumber.trim() || !form.name.trim() || photoError) return;

    if (editingId) {
      // UAT-7.2: Simpan perubahan sparepart (misal Ready Stock -> Pre-Order)
      setSpareparts((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    } else {
      // UAT-7.1: Tambah sparepart baru ke katalog
      const newItem = {
        id: `SP-${Date.now()}`,
        ...form,
      };
      setSpareparts((prev) => [newItem, ...prev]);
    }

    setIsFormOpen(false);
    setEditingId(null);
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    setSpareparts((prev) => prev.filter((item) => item.id !== deleteTarget.id));
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Daftar Katalog Sparepart ({spareparts.length})
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Perubahan data dan status stok langsung tampil pada katalog publik
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nomor part / nama..."
              className="px-3.5 py-2 border border-slate-300 rounded-lg text-sm"
            />
            <button
              type="button"
              onClick={handleOpenAdd}
              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold rounded-lg transition cursor-pointer"
            >
              + Tambah
            </button>
          </div>
        </div>

        {/* Form Tambah / Ubah Sparepart (UAT-7.1 & UAT-7.2) */}
        {isFormOpen && (
          <form
            onSubmit={handleSave}
            className="mb-6 p-5 bg-slate-50 border border-slate-200 rounded-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <h3 className="font-bold text-slate-800 text-sm">
                {editingId ? 'Ubah Data Sparepart' : 'Tambah Sparepart Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
                className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Tutup ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nomor Part *
                </label>
                <input
                  type="text"
                  required
                  value={form.partNumber}
                  onChange={(e) =>
                    setForm({ ...form, partNumber: e.target.value })
                  }
                  placeholder="708-2L-00300"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nama Part *
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Hydraulic Main Pump"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tipe Unit Cocok *
                </label>
                <input
                  type="text"
                  required
                  value={form.unitType}
                  onChange={(e) =>
                    setForm({ ...form, unitType: e.target.value })
                  }
                  placeholder="Komatsu PC200-8 / PC300"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Kategori
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  <option value="Hydraulic System">Hydraulic System</option>
                  <option value="Engine Parts">Engine Parts</option>
                  <option value="Undercarriage">Undercarriage</option>
                  <option value="Electrical & Sensor">Electrical & Sensor</option>
                  <option value="Filter & Seal Kit">Filter & Seal Kit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Status Stok
                </label>
                <select
                  value={form.stock}
                  onChange={(e) => setForm({ ...form, stock: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-white"
                >
                  <option value="Ready Stock">Ready Stock</option>
                  <option value="Pre-Order">Pre-Order</option>
                  <option value="Stok Terbatas">Stok Terbatas</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Unggah Foto Sparepart
                </label>
                <input
                  type="file"
                  onChange={handlePhotoUpload}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-slate-800 file:text-white file:cursor-pointer"
                />
              </div>
            </div>

            {photoError && (
              <p className="text-xs font-medium text-red-600">{photoError}</p>
            )}

            {form.image && (
              <div className="flex items-center gap-3">
                <img
                  src={form.image}
                  alt="Preview Sparepart"
                  className="h-16 w-16 object-cover rounded-lg border border-slate-300"
                />
                <span className="text-xs text-slate-500">
                  Foto siap disimpan
                </span>
              </div>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsFormOpen(false)}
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

        {/* Tabel Daftar Sparepart */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                <th className="p-3">Foto</th>
                <th className="p-3">Nomor Part</th>
                <th className="p-3">Nama Part</th>
                <th className="p-3">Tipe Unit Cocok</th>
                <th className="p-3">Status Stok</th>
                <th className="p-3">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredParts.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-6 text-center text-slate-500">
                    Belum ada data suku cadang.
                  </td>
                </tr>
              ) : (
                filteredParts.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-slate-100 hover:bg-slate-50"
                  >
                    <td className="p-3">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-11 w-11 rounded-lg object-cover border border-slate-200"
                        />
                      ) : (
                        <div className="h-11 w-11 rounded-lg bg-slate-200 flex items-center justify-center text-[10px] text-slate-500 font-semibold">
                          PART
                        </div>
                      )}
                    </td>
                    <td className="p-3 font-semibold text-slate-900">
                      {item.partNumber}
                    </td>
                    <td className="p-3">{item.name}</td>
                    <td className="p-3 text-slate-600">
                      {item.unitType || '-'}
                    </td>
                    <td className="p-3">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          item.stock === 'Pre-Order'
                            ? 'bg-amber-100 text-amber-800'
                            : item.stock === 'Stok Terbatas'
                            ? 'bg-orange-100 text-orange-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {item.stock}
                      </span>
                    </td>
                    <td className="p-3 space-x-2 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleOpenEdit(item)}
                        className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-xs font-medium cursor-pointer"
                      >
                        Ubah
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(item)}
                        className="px-3 py-1 bg-red-600 hover:bg-red-700 text-white rounded text-xs font-medium cursor-pointer"
                      >
                        Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Konfirmasi Penghapusan (UAT-7.3) */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900">
              Konfirmasi Hapus Sparepart
            </h3>
            <p className="text-sm text-slate-600">
              Apakah Anda yakin ingin menghapus suku cadang{' '}
              <strong>
                {deleteTarget.name} ({deleteTarget.partNumber})
              </strong>{' '}
              dari katalog?
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold rounded-lg cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg cursor-pointer"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}