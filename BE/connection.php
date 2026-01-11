<?php
// Mengizinkan akses dari semua domain/port (termasuk localhost:5173)
header("Access-Control-Allow-Origin: *");

// Mengizinkan metode HTTP yang dipakai (GET, POST, PUT, DELETE)
header("Access-Control-Allow-Methods: GET, POST, OPTIONS, PUT, DELETE");

// Mengizinkan header tipe konten (penting untuk pengiriman JSON)
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
// -----------------------------------------------------------

//informasi koneksi database
$host = "localhost"; //nama host db
$username = "root"; // nama pengguna db
$password = ""; //kata sandi db
$database = "pweb_joshua"; //nama db

// membuat koneksi database
$koneksi = mysqli_connect($host, $username, $password, $database);

// Cek koneksi (Opsional, untuk memastikan tidak ada error koneksi yang merusak JSON)
if (mysqli_connect_errno()) {
    // Jika gagal, kirim respon JSON error lalu matikan proses
    echo json_encode(["status" => "error", "message" => "Gagal koneksi database: " . mysqli_connect_error()]);
    exit();
}
?>