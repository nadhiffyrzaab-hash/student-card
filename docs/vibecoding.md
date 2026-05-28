# JURNAL VIBECODING & REKAYASA PERANGKAT LUNAK

**Nama:** Nadhif Fayruz Ramadhan  
**Kelas:** XI-B  
**Nama Proyek:** Student Card React  
**Link Vercel:** [LINK VERCEL KAMU]

---

# 1. Definisi Stack & Arsitektur

## Stack yang Digunakan

| Teknologi | Fungsi |
|---|---|
| React JS | Library utama untuk membuat tampilan web |
| Vite | Build tool React agar project berjalan lebih cepat |
| CSS Murni | Digunakan untuk styling tampilan card |
| JavaScript ES6 | Digunakan untuk manipulasi data array |
| ChatGPT | Membantu proses vibecoding dan debugging |

---

## Arsitektur Sederhana Aplikasi

Project ini menggunakan konsep Single Page Application (SPA) sederhana dengan React. Data siswa disimpan dalam bentuk array of objects lalu ditampilkan menggunakan method `.map()` menjadi beberapa card profile.

---

## Alasan Pemisahan Komponen

Saya memisahkan tampilan card agar struktur kode lebih rapi dan mudah dibaca. Dengan cara ini, data siswa dapat ditampilkan secara dinamis tanpa menulis card satu per satu secara manual.

---

# 2. Strategi Prompting

## Prompt 1

> "Bantu buatkan card profile siswa menggunakan React dan array of objects."

## Prompt 2

> "Buatkan tampilan card modern sederhana menggunakan CSS murni."

---

## Hasil Evaluasi Prompt

AI cukup membantu dalam membuat struktur dasar aplikasi, tetapi beberapa bagian styling dan penempatan layout masih perlu disesuaikan kembali agar tampil lebih rapi.

---

# 3. Log Problem Solving

## Deskripsi Error / Bug

Data card awalnya tidak muncul di halaman website.

---

## Langkah Investigasi

Saya mencoba mengecek struktur array dan memastikan method `.map()` sudah dipanggil dengan benar pada JSX.

---

## Kolaborasi dengan AI

> "Saya meminta AI membantu mencari penyebab data array tidak tampil di React."

---

## Solusi Akhir

Ternyata data belum di-render menggunakan `.map()` dengan benar sehingga card tidak muncul pada halaman.

---

# 4. Refleksi Pribadi

Saya belajar bahwa React dapat menampilkan data secara dinamis menggunakan array dan method `.map()`. Saya juga mulai memahami cara membuat tampilan berbasis component agar kode lebih rapi dan mudah dikembangkan kembali.

---

**Nadhif Fayruz Ramadhan**  
XI-B — Rekayasa Perangkat Lunak  
2026