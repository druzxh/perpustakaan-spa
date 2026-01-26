# Perpustakaan Digital (Library Catalog SPA)

Aplikasi Single Page Application (SPA) modern untuk manajemen katalog buku perpustakaan, dibangun dengan **React** dan **Vite**. Aplikasi ini memungkinkan pengguna untuk mengelola data buku (CRUD) dengan antarmuka yang responsif dan user-friendly.

![Desktop View](./public/screenshots/desktop_1.png)


## Fitur Utama

- **Manajemen Buku (CRUD)**:
  - **Create**: Tambah buku baru dengan validasi form.
  - **Read**: Tampilkan daftar buku dalam tampilan Grid atau List.
  - **Update**: Edit informasi buku secara real-time.
  - **Delete**: Hapus buku dengan modal konfirmasi.
- **Pencarian & Filter**: 
  - Cari buku berdasarkan judul atau penulis.
  - Filter buku berdasarkan kategori (Fiksi, Teknologi, Sains, dll).
- **Responsive Design**: Tampilan yang optimal di Desktop, Tablet, dan Mobile.
- **State Management**: Menggunakan React Context API untuk pengelolaan state global.
- **Data Persistence**: Menggunakan LocalStorage untuk menyimpan data buku, sehingga data tidak hilang saat refresh.
- **Modern UI/UX**:
  - Desain modern dengan gradient dan card layout.
  - Animasi transisi yang halus.
  - Notifikasi Toast untuk feedback user.

## Teknologi yang Digunakan

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Native CSS modern (CSS Variables, Flexbox, Grid)
- **Persistensi Data**: LocalStorage API
- **Font**: Inter (via Google Fonts)

## Struktur Folder

```
perpustakaan/
├── public/                 # Aset statis (favicon, screenshots)
├── src/
│   ├── components/         # Komponen React reusable
│   │   ├── BookCard.jsx    # Kartu tampilan buku
│   │   ├── BookForm.jsx    # Form tambah/edit buku
│   │   ├── BookList.jsx    # Container daftar buku & filter
│   │   ├── Footer.jsx      # Footer aplikasi
│   │   ├── Modal.jsx       # Modal dialog reusable
│   │   ├── Navbar.jsx      # Navigasi utama
│   │   └── Toast.jsx       # Notifikasi popup
│   ├── context/
│   │   └── BookContext.jsx # Global state management
│   ├── utils/
│   │   ├── initialData.js  # Data dummy awal
│   │   └── localStorage.js # Helper functions
│   ├── styles/             # (Optional) Folder stylesheet tambahan
│   ├── App.jsx             # Komponen utama & routing logika
│   ├── main.jsx            # Entry point aplikasi
│   └── index.css           # Global styles & variables
├── index.html              # HTML entry point
├── package.json            # Dependensi proyek
└── vite.config.js          # Konfigurasi Vite
```

## Instalasi dan Cara Menjalankan

Ikuti langkah-langkah berikut untuk menjalankan aplikasi di komputer lokal Anda:

### Prasyarat
- Node.js (v14 atau lebih baru) saran v20
- npm (Node Package Manager)

### Langkah-langkah

1. **Clone atau Download Proyek**
   (Jika menggunakan git)
   ```bash
   git clone <repository-url>
   cd perpustakaan
   ```

2. **Install Dependensi**
   Jalankan perintah berikut di terminal:
   ```bash
   npm install
   ```

3. **Jalankan Aplikasi (Mode Development)**
   ```bash
   npm run dev
   ```
   Aplikasi akan berjalan di `http://localhost:5173/` (atau port lain yang tersedia).

4. **Build untuk Produksi** (Opsional)
   Untuk membuat versi produksi yang teroptimasi:
   ```bash
   npm run build
   ```
   Hasil build akan berada di folder `dist/`.

## Galeri Tampilan

### Tampilan Tablet & Mobile
| Tablet View | Mobile View |
|:---:|:---:|
| ![Tablet](./public/screenshots/tab_1.png) | ![Mobile](./public/screenshots/mobile_3.png)
---

![Desktop View](./public/screenshots/desktop_2.png)
![Desktop View](./public/screenshots/desktop_3.png)
![Desktop View](./public/screenshots/desktop_4.png)

<div style="display: flex; gap: 10px;">
  <img src="./public/screenshots/mobile_1.png" width="200" />
  <img src="./public/screenshots/mobile_2.png" width="200" />
  <img src="./public/screenshots/mobile_4.png" width="200" />
</div>

Dikembangkan untuk memenuhi tugas proyek ITTS - Single Page Application Manajemen Data.
