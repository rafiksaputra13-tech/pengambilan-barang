CREATE DATABASE bmn_db;
USE bmn_db;

CREATE TABLE peminjaman (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100),
    barang TEXT,
    keterangan TEXT,
    foto VARCHAR(255),
    tanggal DATETIME
);