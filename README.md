# Tugas 1 — Aplikasi Card Profil Siswa

Aplikasi React untuk menampilkan data siswa dalam bentuk card modern.

## Konsep yang Digunakan

- **Array of Objects** — data siswa disimpan dalam array berisi objek
- **map()** — render setiap kartu siswa dari array data
- **Destructuring** — mengekstrak properti objek siswa
- **Functional Component** — semua komponen menggunakan function
- **CSS Variables** — warna aksen dinamis per kartu

## Fitur

- 6 kartu profil siswa dengan avatar, kelas, jurusan, motto, dan prestasi
- Progress bar nilai rata-rata per siswa
- Statistik ringkas di header (total siswa, rata-rata nilai, nilai tertinggi)
- Responsive — tampil 1 kolom di mobile, hingga 3 kolom di desktop
- Dark mode aesthetic

## Cara Menjalankan

```bash
# 1. Masuk ke folder project
cd tugas-1-card

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka browser di `http://localhost:5173`

## Build untuk Production

```bash
npm run build
npm run preview
```

## Struktur File

```
tugas-1-card/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx      ← entry point
    ├── index.css     ← reset & base styles
    ├── App.jsx       ← komponen utama + data siswa
    └── App.css       ← styling lengkap
```
