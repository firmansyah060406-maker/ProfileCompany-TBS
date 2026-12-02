import React, { useState, useEffect } from 'react';

export default function NewsTab() {
  const [newsList, setNewsList] = useState([]);
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [desc, setDesc] = useState('');
  const [fileImg, setFileImg] = useState(null);
  const [previewImg, setPreviewImg] = useState('');

  // Ambil data berita dari PostgreSQL saat halaman dibuka
  const fetchNews = async () => {
    const res = await fetch('http://localhost:5000/api/berita');
    const data = await res.json();
    setNewsList(data);
  };

  useEffect(() => {
    fetchNews();
  }, []);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFileImg(file);
      setPreviewImg(URL.createObjectURL(file));
    }
  };

  const handleAddNews = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', title);
    formData.append('date', date);
    formData.append('desc', desc);
    formData.append('img', fileImg);

    const res = await fetch('http://localhost:5000/api/berita', {
      method: 'POST',
      body: formData,
    });

    if (res.ok) {
      setTitle('');
      setDate('');
      setDesc('');
      setFileImg(null);
      setPreviewImg('');
      fetchNews(); // Refresh daftar berita dari database
      alert('Berita berhasil tersimpan di PostgreSQL!');
    }
  };

  const handleDeleteNews = async (id) => {
    await fetch(`http://localhost:5000/api/berita/${id}`, { method: 'DELETE' });
    fetchNews();
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <h3 className="text-xl font-bold text-[#0B2545] mb-4">Tambah Berita / Kegiatan Baru</h3>
        <form onSubmit={handleAddNews} className="grid sm:grid-cols-2 gap-4">
          <input type="text" placeholder="Judul Berita" required value={title} onChange={(e) => setTitle(e.target.value)} className="bg-slate-50 border border-slate-300 rounded-lg p-3 text-sm focus:outline-none" />
          <input type="text" placeholder="Tanggal (Contoh: 20 Oktober 2026)" required value={date} onChange={(e) => setDate(e.target.value)} className="bg-slate-50 border border-slate-300 rounded-lg p-3 text-sm focus:outline-none" />
          
          <div className="sm:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">Pilih Foto Berita (Dari Komputer/Galeri)</label>
            <input type="file" accept="image/*" required onChange={handleFileChange} className="w-full bg-slate-50 border border-slate-300 rounded-lg p-2.5 text-sm file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-[#0B2545] file:text-white cursor-pointer" />
          </div>

          {previewImg && (
            <div className="sm:col-span-2">
              <img src={previewImg} alt="Preview" className="h-32 object-cover rounded-xl border border-slate-200" />
            </div>
          )}

          <textarea rows="3" placeholder="Isi berita lengkap..." required value={desc} onChange={(e) => setDesc(e.target.value)} className="sm:col-span-2 bg-slate-50 border border-slate-300 rounded-lg p-3 text-sm focus:outline-none"></textarea>
          <div className="sm:col-span-2">
            <button type="submit" className="bg-[#0B2545] text-white px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-blue-900 transition">
              + Publikasikan Berita
            </button>
          </div>
        </form>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8">
        <h3 className="text-xl font-bold text-[#0B2545] mb-6">Daftar Berita Aktif</h3>
        <div className="grid sm:grid-cols-2 gap-6">
          {newsList.map((news) => (
            <div key={news.id} className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50 flex flex-col justify-between">
              <div>
                <img src={news.img_url} alt={news.title} className="w-full h-40 object-cover" />
                <div className="p-4">
                  <span className="text-[11px] font-semibold text-slate-400">{news.date}</span>
                  <h4 className="font-bold text-[#0B2545] text-base mt-1">{news.title}</h4>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-2">{news.desc_text}</p>
                </div>
              </div>
              <div className="p-4 pt-0 text-right">
                <button onClick={() => handleDeleteNews(news.id)} className="text-red-500 hover:text-red-700 text-xs font-bold">
                  Hapus Berita
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}