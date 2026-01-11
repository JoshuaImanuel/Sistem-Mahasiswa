<?php
// File: BE/update.php
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=UTF-8');
header('Access-Control-Allow-Methods: PUT, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once('connection.php');
$response = array();

if ($_SERVER['REQUEST_METHOD'] === 'PUT') {
    
    // 1. CARA BARU: Ambil ID dari parameter ?id=...
    if (isset($_GET['id'])) {
        $id = $_GET['id'];
        
        // 2. Ambil Data JSON
        $input = json_decode(file_get_contents("php://input"), true);

        if (isset($input['npm']) && isset($input['nama']) && isset($input['kelas'])) {
            $npm = $input['npm'];
            $nama = $input['nama'];
            $kelas = $input['kelas'];

            $sql = "UPDATE mhs_joshua SET npm='$npm', nama='$nama', kelas='$kelas' WHERE id='$id'";

            if (mysqli_query($koneksi, $sql)) {
                $response['status'] = 'success';
                $response['message'] = 'Berhasil update data';
            } else {
                $response['status'] = 'error';
                $response['message'] = 'Gagal query: ' . mysqli_error($koneksi);
            }
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Data input tidak lengkap';
        }
    } else {
        $response['status'] = 'error';
        $response['message'] = 'Parameter ID tidak ditemukan';
    }
}
echo json_encode($response);
?>