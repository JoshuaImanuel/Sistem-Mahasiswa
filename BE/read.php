<?php
// File: BE/read.php

// Header wajib agar bisa diakses oleh React (port 5173)
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

// Menangani preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Panggil koneksi database
require_once('connection.php');

// Array untuk respon
$response = array();

// Pastikan method adalah GET
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    
    // Query untuk mengambil SEMUA data, diurutkan dari yang terbaru (ID terbesar)
    $sql = "SELECT * FROM mhs_joshua ORDER BY id DESC";
    $result = mysqli_query($koneksi, $sql);

    if ($result) {
        $data = array();
        
        // Loop hasil query dan masukkan ke array
        while ($row = mysqli_fetch_assoc($result)) {
            $data[] = $row;
        }

        // Kirim respon sukses beserta datanya
        $response['status'] = 'success';
        $response['data'] = $data;
    } else {
        $response['status'] = 'error';
        $response['message'] = 'Gagal mengambil data: ' . mysqli_error($koneksi);
    }
} else {
    $response['status'] = 'error';
    $response['message'] = 'Metode request tidak valid';
}

// Tutup koneksi dan cetak JSON
mysqli_close($koneksi);
echo json_encode($response);
?>