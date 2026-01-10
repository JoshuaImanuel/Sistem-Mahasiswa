# Sistem Informasi Manajemen Mahasiswa

Aplikasi berbasis web sederhana untuk mengelola data mahasiswa (CRUD - Create, Read, Update, Delete) yang dibangun menggunakan React (Vite) sebagai Frontend dan PHP Native sebagai Backend.

## 🛠️ Teknologi yang Digunakan

* **Frontend:** React.js, React Router DOM, Tailwind CSS, Vite.
* **Backend:** PHP (Native), MySQL.
* **Server:** Apache (via XAMPP).
* **Tools:** Visual Studio Code, Git.

## 🚀 Fitur Utama

1.  **Daftar Mahasiswa:** Menampilkan seluruh data mahasiswa dalam tabel responsif.
2.  **Pencarian (Search):** Mencari data spesifik berdasarkan ID atau Nama menggunakan filter API dan Client-side.
3.  **Tambah Data:** Formulir untuk mendaftarkan mahasiswa baru.
4.  **Edit Data:** Mengubah informasi mahasiswa yang sudah ada.
5.  **Hapus Data:** Menghapus data mahasiswa dari database dengan konfirmasi.
6.  **Detail View:** Halaman khusus untuk melihat informasi detail mahasiswa.

## ⚙️ Prasyarat Instalasi

Sebelum menjalankan aplikasi, pastikan Anda telah menginstal:
* Node.js & NPM (untuk menjalankan React).
* XAMPP atau WAMP (untuk menjalankan server PHP dan MySQL).
* Web Browser (Chrome/Edge/Firefox).

## 📥 Panduan Instalasi & Menjalankan Aplikasi

### 1. Konfigurasi Backend (Database & API)

1.  Pastikan aplikasi XAMPP sudah berjalan (aktifkan module **Apache** dan **MySQL**).
2.  Buka `phpMyAdmin` (biasanya di `http://localhost/phpmyadmin`).
3.  Buat database baru dengan nama **`pweb_joshua`**.
4.  Jalankan perintah SQL berikut pada tab SQL untuk membuat tabel:

    ```sql
    CREATE TABLE mhs_joshua (
        id INT(11) AUTO_INCREMENT PRIMARY KEY,
        npm VARCHAR(20) NOT NULL,
        nama VARCHAR(100) NOT NULL,
        kelas VARCHAR(50) NOT NULL
    );
    ```

5.  Salin folder backend proyek Anda (folder `BE`) ke dalam folder `htdocs` di instalasi XAMPP Anda.
    * Contoh path: `C:\xampp\htdocs\pweb\BE`
6.  Pastikan konfigurasi di file `koneksi.php` sudah sesuai dengan kredensial database Anda (default user: `root`, password: kosong).

### 2. Konfigurasi Frontend (React)

1.  Buka terminal atau Command Prompt.
2.  Arahkan direktori ke folder frontend proyek (folder `FE` atau folder root React Anda).
3.  Instal dependensi yang diperlukan dengan menjalankan perintah:
    ```bash
    npm install
    ```
4.  Setelah instalasi selesai, jalankan server pengembangan dengan perintah:
    ```bash
    npm run dev
    ```
5.  Buka alamat lokal yang muncul di terminal (biasanya `http://localhost:5173`) pada browser Anda.

## 📂 Struktur API Endpoint

Backend menyediakan endpoint berikut untuk diakses oleh Frontend:

* `GET /read.php` - Mengambil seluruh data mahasiswa.
* `GET /read_by_id.php?id={id}` - Mengambil satu data spesifik berdasarkan ID.
* `POST /create.php` - Menambahkan data baru (Body: npm, nama, kelas).
* `PUT /update.php?id={id}` - Memperbarui data (Body: JSON).
* `DELETE /delete.php?id={id}` - Menghapus data berdasarkan ID.

## 📝 Catatan Penting (Troubleshooting)

* **Masalah CORS:** Jika Anda menemui error "Network Error" atau masalah CORS, pastikan file PHP backend Anda memiliki header berikut di bagian paling atas:
    ```php
    header("Access-Control-Allow-Origin: *");
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type");
    ```
* **Database Error:** Pastikan nama database di `koneksi.php` sama persis dengan yang Anda buat di phpMyAdmin (`pweb_joshua`).

---
Dibuat untuk tugas Pemrograman Web (PWEB).
