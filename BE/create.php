<?php
// Mengizinkan akses dari semua port (termasuk 5173)
header('Access-Control-Allow-Origin: *'); 
header('Content-Type: application/json');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Handle preflight request
if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    http_response_code(200);
    exit;
}

require('connection.php'); 

$response = array();

if($_SERVER['REQUEST_METHOD'] === 'POST'){
        // Ambil data dari React
        $npm = isset($_POST['npm']) ? $_POST['npm'] : '';
        $nama = isset($_POST['nama']) ? $_POST['nama'] : '';
        $kelas = isset($_POST['kelas']) ? $_POST['kelas'] : '';

        if($npm && $nama && $kelas) {
            $sql = "INSERT INTO mhs_joshua (npm, nama, kelas) VALUES ('$npm', '$nama', '$kelas')";

            if(mysqli_query($koneksi, $sql)){
                $response['status'] = 'success';
                $response['message'] = 'Data berhasil ditambahkan';
            }else{
                $response['status'] = 'error';
                $response['message'] = 'Gagal menyimpan: ' . mysqli_error($koneksi);
            }
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Data tidak lengkap (NPM, Nama, atau Kelas kosong)';
        }
} else {
    // Jika diakses bukan lewat POST
    $response['status'] = 'error';
    $response['message'] = 'Metode request salah';
}

mysqli_close($koneksi);
echo json_encode($response);
?>