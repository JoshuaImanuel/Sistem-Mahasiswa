<?php
 header('Content-Type: application/json');

 header('Access-Control-Allow-Origin: *');

 header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
 
 header('Access-Control-Allow-Headers: Content-Type, Authorization');

if($_SERVER['REQUEST_METHOD'] === 'OPTIONS'){
    http_response_code(200);
    exit;
}
require('connection.php');

$response = array();

if($_SERVER['REQUEST_METHOD'] === 'GET'){
    // Try to get id from query param first, then fallback to path segment
    $id = null;
    if(isset($_GET['id'])){
        $id = $_GET['id'];
    } else {
        $url = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
        $parts = explode('/', trim($url, '/'));
        $last = end($parts);
        // if last part is the script name, skip it
        if($last !== basename(__FILE__)){
            $id = $last;
        }
    }

    if($id !== null && is_numeric($id)){
        $id = intval($id);
        $sql = "SELECT * FROM mhs_joshua WHERE id = $id";
        $result = mysqli_query($koneksi, $sql);

        if($result && mysqli_num_rows($result) > 0){
            $row = mysqli_fetch_assoc($result);
            $response['status'] = 'success';
            $response['data'] = $row;
        } else {
            $response['status'] = 'error';
            $response['message'] = 'Data dengan ID ' . $id . ' tidak ditemukan';
        }
    } else {
        $response['status'] = 'error';
        $response['message'] = 'ID tidak valid atau tidak diberikan';
    }
} else {
    $response['status'] = 'error';
    $response['message'] = 'Metode HTTP tidak valid';
}

mysqli_close($koneksi);
echo json_encode($response);
?>