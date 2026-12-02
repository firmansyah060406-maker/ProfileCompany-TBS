require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const pool = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// ================= 1. ROUTES BERITA =================
app.get('/api/berita', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM berita ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/berita', upload.single('img'), async (req, res) => {
  try {
    const { title, date, desc } = req.body;
    const imgUrl = req.file ? `http://localhost:${PORT}/uploads/${req.file.filename}` : '';
    const result = await pool.query(
      'INSERT INTO berita (title, date, desc_text, img_url) VALUES ($1, $2, $3, $4) RETURNING *',
      [title, date, desc, imgUrl]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/berita/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM berita WHERE id = $1', [req.params.id]);
    res.json({ message: 'Berita dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= 2. ROUTES KATALOG SPAREPART =================
app.get('/api/spareparts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM spareparts ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/spareparts', upload.single('img'), async (req, res) => {
  try {
    const { name, part_no, brand, stock_status, description } = req.body;
    const imgUrl = req.file ? `http://localhost:${PORT}/uploads/${req.file.filename}` : '';
    const result = await pool.query(
      'INSERT INTO spareparts (name, part_no, brand, stock_status, description, img_url) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [name, part_no, brand, stock_status, description, imgUrl]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/spareparts/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM spareparts WHERE id = $1', [req.params.id]);
    res.json({ message: 'Sparepart dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= 3. ROUTES GALERI LAPANGAN =================
app.get('/api/galeri', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM galeri ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/galeri', upload.single('img'), async (req, res) => {
  try {
    const { title, location } = req.body;
    const imgUrl = req.file ? `http://localhost:${PORT}/uploads/${req.file.filename}` : '';
    const result = await pool.query(
      'INSERT INTO galeri (title, location, img_url) VALUES ($1, $2, $3) RETURNING *',
      [title, location, imgUrl]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/galeri/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM galeri WHERE id = $1', [req.params.id]);
    res.json({ message: 'Foto galeri dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= 4. ROUTES WORK ORDER & TRACKING =================
app.get('/api/work-orders', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM work_orders ORDER BY id DESC');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/work-orders', async (req, res) => {
  try {
    const { client_name, phone, unit_type, jobsite, issue_desc } = req.body;
    const today = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomNum = Math.floor(100 + Math.random() * 900);
    const woNumber = `WO/TBS/${today}/${randomNum}`;

    const result = await pool.query(
      'INSERT INTO work_orders (wo_number, client_name, phone, unit_type, jobsite, issue_desc) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [woNumber, client_name, phone, unit_type, jobsite, issue_desc]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put('/api/work-orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const result = await pool.query(
      'UPDATE work_orders SET status = $1 WHERE id = $2 RETURNING *',
      [status, req.params.id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete('/api/work-orders/:id', async (req, res) => {
  try {
    await pool.query('DELETE FROM work_orders WHERE id = $1', [req.params.id]);
    res.json({ message: 'Work Order dihapus' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/work-orders/track', async (req, res) => {
  try {
    const { wo } = req.query;
    const result = await pool.query('SELECT * FROM work_orders WHERE wo_number = $1', [wo]);
    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'Nomor Work Order tidak ditemukan' });
    }
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server backend PT TBS berjalan di http://localhost:${PORT}`);
});