// ============================================================
// App.jsx — Tugas 1: Aplikasi Card Profil Siswa
// Konsep: Array of Objects, map(), Functional Component
// ============================================================

import './App.css'

// ── Data siswa (Array of Objects) ──
// Setiap objek mewakili satu siswa dengan properti lengkap
const dataSiswa = [
  {
    id: 1,
    nama: 'Ahmad Fauzi',
    kelas: 'XII IPA 1',
    jurusan: 'Sains & Teknologi',
    motto: 'Ilmu adalah cahaya yang menerangi jalan menuju kesuksesan.',
    prestasi: ['Juara 1 Olimpiade Fisika', 'Ketua OSIS'],
    nilai: 95,
    emoji: '👨‍💻',
    warna: '#6366f1',
  },
  {
    id: 2,
    nama: 'Siti Rahayu',
    kelas: 'XII IPA 2',
    jurusan: 'Sains & Teknologi',
    motto: 'Kerja keras hari ini adalah investasi terbaik untuk masa depan.',
    prestasi: ['Juara 2 Olimpiade Kimia', 'Anggota PMR'],
    nilai: 92,
    emoji: '👩‍🎓',
    warna: '#ec4899',
  },
  {
    id: 3,
    nama: 'Budi Santoso',
    kelas: 'XII IPS 1',
    jurusan: 'Ilmu Sosial',
    motto: 'Jangan takut gagal, takutlah tidak pernah mencoba.',
    prestasi: ['Juara Debat Bahasa Inggris', 'Kapten Basket'],
    nilai: 88,
    emoji: '🧑‍🏫',
    warna: '#10b981',
  },
  {
    id: 4,
    nama: 'Dewi Lestari',
    kelas: 'XI IPA 1',
    jurusan: 'Sains & Teknologi',
    motto: 'Belajar tanpa berpikir sia-sia, berpikir tanpa belajar berbahaya.',
    prestasi: ['Juara 1 Olimpiade Biologi', 'Editor Majalah Sekolah'],
    nilai: 97,
    emoji: '👩‍🔬',
    warna: '#f59e0b',
  },
  {
    id: 5,
    nama: 'Rizky Pratama',
    kelas: 'XI IPS 2',
    jurusan: 'Ilmu Sosial',
    motto: 'Sukses bukan tentang seberapa cepat, tapi seberapa konsisten.',
    prestasi: ['Juara Fotografi Nasional', 'Anggota Paskibra'],
    nilai: 85,
    emoji: '🧑‍💼',
    warna: '#06b6d4',
  },
  {
    id: 6,
    nama: 'Nurul Hidayah',
    kelas: 'X IPA 3',
    jurusan: 'Sains & Teknologi',
    motto: 'Setiap hari adalah kesempatan baru untuk menjadi lebih baik.',
    prestasi: ['Juara Olimpiade Matematika', 'Ketua Rohis'],
    nilai: 98,
    emoji: '👩‍🎨',
    warna: '#a855f7',
  },
]

// ── Komponen NilaiBar: progress bar nilai siswa ──
const NilaiBar = ({ nilai, warna }) => (
  <div className="nilai-bar">
    <div className="nilai-bar__header">
      <span className="nilai-bar__label">Nilai Rata-rata</span>
      <span className="nilai-bar__angka" style={{ color: warna }}>{nilai}</span>
    </div>
    <div className="nilai-bar__track">
      <div
        className="nilai-bar__fill"
        style={{ width: `${nilai}%`, background: warna }}
      />
    </div>
  </div>
)

// ── Komponen StudentCard: kartu satu siswa ──
const StudentCard = ({ siswa }) => {
  // Destructuring object siswa
  const { nama, kelas, jurusan, motto, prestasi, nilai, emoji, warna } = siswa

  return (
    <article className="student-card" style={{ '--aksen': warna }}>
      {/* Garis aksen atas */}
      <div className="student-card__accent" />

      {/* Avatar */}
      <div className="student-card__avatar" style={{ background: `${warna}22`, border: `2px solid ${warna}` }}>
        <span>{emoji}</span>
      </div>

      {/* Info utama */}
      <div className="student-card__info">
        <h2 className="student-card__nama">{nama}</h2>
        <span className="student-card__kelas">{kelas}</span>
        <span className="student-card__jurusan">{jurusan}</span>
      </div>

      {/* Motto */}
      <blockquote className="student-card__motto">
        "{motto}"
      </blockquote>

      {/* Prestasi — map() pada array prestasi */}
      <ul className="student-card__prestasi">
        {prestasi.map((item, index) => (
          <li key={index} className="prestasi-item">
            <span className="prestasi-item__dot" style={{ background: warna }} />
            {item}
          </li>
        ))}
      </ul>

      {/* Nilai */}
      <NilaiBar nilai={nilai} warna={warna} />
    </article>
  )
}

// ── Komponen utama App ──
function App() {
  // Hitung statistik menggunakan map() dan reduce()
  const totalSiswa  = dataSiswa.length
  const rataRata    = Math.round(dataSiswa.reduce((sum, s) => sum + s.nilai, 0) / totalSiswa)
  const nilaiTertinggi = Math.max(...dataSiswa.map((s) => s.nilai))
  const jurusanUnik = [...new Set(dataSiswa.map((s) => s.jurusan))].length

  return (
    <div className="app">

      {/* Header */}
      <header className="app-header">
        <div className="app-header__inner">
          <h1 className="app-header__title">
            <span>🎓</span> Profil Siswa Berprestasi
          </h1>
          <p className="app-header__sub">
            Data lengkap siswa unggulan tahun ajaran 2024/2025
          </p>

          {/* Statistik ringkas */}
          <div className="app-header__stats">
            {[
              { label: 'Total Siswa',    value: totalSiswa,      icon: '👥' },
              { label: 'Rata-rata Nilai', value: rataRata,       icon: '📊' },
              { label: 'Nilai Tertinggi', value: nilaiTertinggi, icon: '🏆' },
              { label: 'Jurusan',         value: jurusanUnik,    icon: '📚' },
            ].map((stat) => (
              <div key={stat.label} className="header-stat">
                <span className="header-stat__icon">{stat.icon}</span>
                <span className="header-stat__value">{stat.value}</span>
                <span className="header-stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Grid kartu — map() untuk render setiap siswa */}
      <main className="app-main">
        <div className="card-grid">
          {dataSiswa.map((siswa) => (
            <StudentCard key={siswa.id} siswa={siswa} />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Tugas 1 — Aplikasi Card Siswa · React + Vite</p>
      </footer>
    </div>
  )
}

export default App
