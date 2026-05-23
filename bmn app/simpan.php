<?php
include "koneksi.php";

$nama = $_POST['nama'];
$keterangan = $_POST['keterangan'];
$barang = implode(", ", $_POST['barang']);
$signature = $_POST['signature'];
$tanggal = date("Y-m-d H:i:s");

// simpan foto
$foto = "";
if(isset($_FILES['foto'])){
    $namaFile = $_FILES['foto']['name'];
    $tmp = $_FILES['foto']['tmp_name'];
    move_uploaded_file($tmp, "upload/".$namaFile);
    $foto = $namaFile;
}

// simpan signature
$signData = str_replace('data:image/png;base64,', '', $signature);
$signData = base64_decode($signData);
file_put_contents("upload/sign_".time().".png", $signData);

$query = "INSERT INTO peminjaman 
(nama, barang, keterangan, foto, tanggal) 
VALUES ('$nama','$barang','$keterangan','$foto','$tanggal')";

mysqli_query($conn, $query);

echo "sukses";
?>