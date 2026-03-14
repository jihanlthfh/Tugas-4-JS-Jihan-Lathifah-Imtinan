// TUGAS PERTEMUAN 4- Sistem Manajemen Transportasi (OOP)
//Jihan Lathifah imtinan-Universitas Bhayangkara Jakarta Raya

// Class Pelanggan
class Pelanggan {
  constructor(nama, nomorTelepon) {
    this.nama = nama;
    this.nomorTelepon = nomorTelepon;
    this.kendaraanDisewa = null;
  }

  // mencatat penyewaan kendaraan
  sewaKendaraan(kendaraan) {
    this.kendaraanDisewa = kendaraan;
  }

  // menampilkan data pelanggan
  tampilkanData() {
    return (
      "Nama: " + this.nama +
      " | Telepon: " + this.nomorTelepon +
      " | Kendaraan: " + this.kendaraanDisewa
    );
  }
}

let p1 = new Pelanggan("Jihan", "0867");
let p2 = new Pelanggan("Lathifah", "0898");
let p3 = new Pelanggan("Imtinan", "08123");
let p4 = new Pelanggan("Renita", "08766");

// Transaksi Penyewaan Kendaraan
p1.sewaKendaraan("Motor NMAX");
p2.sewaKendaraan("Motor Beat");
p4.sewaKendaraan("Mobil Avanza");

let daftarPelanggan = [p1, p2, p3, p4];

// Menampilkan daftar penyewa
console.log("DAFTAR PELANGGAN YANG MENYEWA KENDARAAN: ");

let nomor = 1;
let total = 0;

for (let i = 0; i < daftarPelanggan.length; i++) {

  if (daftarPelanggan[i].kendaraanDisewa != null) {
    console.log(nomor + ". " + daftarPelanggan[i].tampilkanData());
    nomor++;
    total++;
  }

}


console.log("Total pelanggan yang menyewa kendaraan: " + total);