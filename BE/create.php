<?php
 header('Content-Type: application/json');

 header('Access-Control-Allow-Origin: http://localhost:3000');

 header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
 
 header('Access-Control-Allow-Headers: Content-Type, Authorization');

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    http_response_code(200);
    exit;
}
header('Content-Type: application/json');
require('connection.php');

$response = array();

if($_SERVER['REQUEST_METHOD'] === 'POST'){
        $npm = $_POST['npm'];
        $nama = $_POST['nama'];
        $kelas = $_POST['kelas'];

        $sql = "INSERT INTO mhs_joshua (npm, nama, kelas) VALUES ('$npm', '$nama', '$kelas')";

        if(mysqli_query($koneksi, $sql)){
            $response['status'] = 'success';
            $response['message'] = 'Data berhasil ditambahkan';
        }else{
            $response['status'] = 'error';
            $response['message'] = 'error' . $sql . '<br>' . mysqli_error($koneksi);
        }
}

mysqli_close($koneksi);
echo json_encode($response);//mengirimkan respon dalam format JSON
?>