<?php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once('connection.php');
$response = array();

if ($_SERVER['REQUEST_METHOD'] === 'DELETE') {
    // CARA BARU: Ambil ID dari parameter ?id=...
    if (isset($_GET['id'])) {
        $id = $_GET['id'];

        // Pastikan ID aman dari SQL Injection
        $id = mysqli_real_escape_string($koneksi, $id);

        $sql = "DELETE FROM mhs_joshua WHERE id = '$id'";
        
        if (mysqli_query($koneksi, $sql)) {
            $response['status'] = 'success';
            $response['message'] = 'Berhasil menghapus data';
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Gagal query: ' . mysqli_error($koneksi);
        }
    } else {
        $response['status'] = 'error';
        $response['message'] = 'Parameter ID tidak ditemukan (Gunakan format delete.php?id=X)';
    }
} else {
    $response['status'] = 'error';
    $response['message'] = 'Metode request salah';
}

mysqli_close($koneksi);
echo json_encode($response);
?>