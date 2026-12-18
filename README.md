# Ruang Belajar Mahasiswa

Website statis berdasarkan dokumen Blueprint Website (T1). Dibuat menggunakan HTML, CSS, dan JavaScript sehingga dapat dipublikasikan gratis melalui GitHub Pages.

## Isi website
- Home, Tentang, Materi Belajar, Artikel & Tips, Latihan & Unduhan, Kontak
- 3 kategori materi: Keterampilan Akademik, Literasi Digital, Pengembangan Diri
- Pencarian materi dan artikel serta filter kategori artikel
- Latihan soal interaktif dengan umpan balik
- Template jadwal belajar, kerangka makalah, dan catatan kuliah
- Tampilan responsif untuk HP dan laptop

## Cara melihat di komputer
Buka `index.html` menggunakan browser. Tidak perlu instalasi.

## Cara mengunggah dan membuat website online dengan GitHub Pages

1. Masuk atau buat akun di https://github.com
2. Klik tombol **New repository**.
3. Isi nama repository, misalnya `ruang-belajar-mahasiswa`.
4. Pilih **Public**, lalu klik **Create repository**.
5. Pada halaman repository, pilih **Add file → Upload files**.
6. Unggah semua isi folder ini (file `index.html`, `style.css`, `script.js`, folder `assets`, dan `downloads`). Pastikan `index.html` berada di bagian paling atas/root repository, bukan di dalam folder tambahan.
7. Klik **Commit changes**.
8. Buka **Settings → Pages**.
9. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
10. Pilih branch **main** dan folder **/(root)**, lalu klik **Save**.
11. Tunggu proses publikasi. Alamat website biasanya:
   `https://USERNAME.github.io/ruang-belajar-mahasiswa/`
   Ganti `USERNAME` dengan username GitHub milikmu. Tautan akan muncul di halaman Settings → Pages setelah berhasil.

## Pengaturan kontak sebelum online
Buka `script.js`, cari baris:
`const CONTACT_EMAIL = "";`
Email pengelola sudah diatur ke `2511102443054@umkt.ac.id`. Tautan WhatsApp sudah diatur ke nomor yang diberikan.`

Website tidak mengarang nomor WhatsApp atau akun Instagram karena data tersebut belum tercantum dalam blueprint. Jika ingin menambahkan WhatsApp/Instagram, tambahkan tautan milik pengelola setelah datanya tersedia.

## Catatan
Konten materi dan artikel pada versi awal ini merupakan isi pengantar yang disusun mengikuti kategori dan topik dalam blueprint. Silakan kembangkan materi, referensi, artikel, dan identitas visual sesuai kebutuhan tugas.
