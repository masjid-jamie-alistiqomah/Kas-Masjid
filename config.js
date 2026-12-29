// =========================================================================
// FILE KONFIGURASI PANEL LED JADWAL SHOLAT (config.js)
// Ubah pengaturan teks, durasi, dan jadwal di bawah ini sesuai kebutuhan.
// =========================================================================

window.LED_CONFIG = {
  // 1. Teks Alamat Lokasi (Tampil pada Fase 1 - Sesi Pertama)
  teksLokasi: "SELAMAT DATANG DI PORTAL KEUANGAN MASJID JAMIE AL-ISTIQOMAH KP. KARANG IYUH RT 03 RW 05 DESA RAJAMANDALA KECAMATAN RAJAPOLAH KABUPATEN TASIKMALAYA",

  // 1B. Teks Peringatan & Ajakan Sholat (Tampil 5 Menit Sebelum s/d 5 Menit Sesudah Adzan)
  // Gunakan {SHOLAT} untuk nama sholat otomatis (misal: SHOLAT DZUHUR / SHOLAT JUM'AT)
  // Gunakan {JAM} untuk jam masuk waktu sholat (misal: 11:48)
  teksPeringatanSholat: {
    sebelumAdzan: "PERSIAPAN MENUJU WAKTU {SHOLAT} ({JAM} WIB) - MARI BERSIAP MENGAMBIL AIR WUDHU",
    setelahAdzan: "WAKTU {SHOLAT} TELAH TIBA - MARI SHOLAT BERJAMAAH DI MASJID BAGI LAKI-LAKI DAN DI RUMAH BAGI PEREMPUAN"
  },

  // 1C. Mode Uji Coba (Preview Tampilan Tulisan Besar Peringatan Sholat)
  // Ubah aktif ke true untuk menguji tampilan, dan kembalikan ke false untuk pemakaian normal
  modeUjiCoba: {
    aktif: false,          // true = paksa tampilkan peringatan | false = jadwal normal
    tahap: "SETELAH",     // Pilih: "SEBELUM" (5 menit sebelum) atau "SETELAH" (5 menit sesudah)
    namaSholat: "DZUHUR", // Contoh: "SHUBUH", "DZUHUR", "ASHAR", "MAGHRIB", "ISYA"
    jamSholat: "11:48"
  },

  // 2. Pengaturan Lokasi & API Jadwal Sholat (Kec. Rajapolah, Kab. Tasikmalaya)
  koordinat: {
    latitude: -7.2185,
    longitude: 108.1912,
    zonaWaktu: "Asia/Jakarta",
    metodeAPI: 20, // 20 = Kementerian Agama Republik Indonesia (KEMENAG)
    koreksiHijriyah: 0 // Ubah ke -1 atau +1 jika perlu penyesuaian tanggal Hijriyah
  },

  // 3. Pengaturan Kecepatan & Durasi Tiap Fase
  pengaturanWaktu: {
    // Kecepatan running text (dalam pixel per detik, semakin besar semakin cepat)
    kecepatanTeksLokasi: 80,
    kecepatanTeksSholat: 80,
    kecepatanTeksTanggal: 80,
    kecepatanTeksPeringatan: 115, // Kecepatan running text huruf besar peringatan sholat

    // Durasi Fase 2: Jam Besar Full Layar (dalam milidetik -> 10000 = 10 detik)
    durasiJamBesarMs: 10000,

    // Durasi tampil per 1 waktu sholat pada Fase 4 (dalam milidetik -> 2500 = 2.5 detik)
    durasiPerWaktuSholatMs: 2500,

    // Jeda animasi naik/turun antar perpindahan baris (dalam milidetik)
    durasiAnimasiTransisiMs: 550
  },

  // 4. Daftar Urutan Waktu yang Ditampilkan pada Fase 4 (Kanan 2/3 Merah)
  daftarTampilFase4: [
    { key: "Imsak", label: "IMSAK" },
    { key: "Shubuh", label: "SHUBUH" },
    { key: "Terbit", label: "TERBIT" },
    { key: "Dhuha", label: "DHUHA" },
    { key: "Dzuhur", label: "DZUHUR" },
    { key: "Ashar", label: "ASHAR" },
    { key: "Maghrib", label: "MAGHRIB" },
    { key: "Isya", label: "ISYA" }
  ],

  // 5. Jadwal Cadangan (Digunakan otomatis jika perangkat tidak terhubung internet)
  jadwalCadangan: {
    Imsak: "04:08",
    Shubuh: "04:18",
    Terbit: "05:36",
    Dhuha: "06:00",
    Dzuhur: "11:48",
    Ashar: "15:11",
    Maghrib: "17:56",
    Isya: "19:10"
  },

  // 6. Nama Bulan Masehi & Hijriyah
  namaBulanMasehi: [
    "JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI",
    "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"
  ],
  namaBulanHijriyah: [
    "MUHARRAM", "SHAFAR", "RABIUL AWAL", "RABIUL AKHIR",
    "JUMADIL AWAL", "JUMADIL AKHIR", "RAJAB", "SYABAN",
    "RAMADHAN", "SYAWAL", "DZULQAIDAH", "DZULHIJJAH"
  ]
};
