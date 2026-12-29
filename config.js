// =========================================================================
// FILE KONFIGURASI PANEL LED JADWAL SHOLAT (config.js)
// Ubah pengaturan teks, durasi, dan jadwal di bawah ini sesuai kebutuhan.
// =========================================================================

window.LED_CONFIG = {
  // 1. Teks Alamat Lokasi (Tampil pada Fase 1 - Sesi Pertama)
  teksLokasi: "SELAMAT DATANG DI PORTAL KEUANGAN MASJID JAMIE AL-ISTIQOMAH KP. KARANG IYUH RT 03 RW 05 DESA RAJAMANDALA KECAMATAN RAJAPOLAH KABUPATEN TASIKMALAYA",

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

    // Durasi Fase 2: Jam Besar Full Layar (dalam milidetik -> 10000 = 10 detik)
    durasiJamBesarMs: 10000,

    // Durasi tampil per 1 waktu sholat pada Fase 4 (dalam milidetik -> 2500 = 2.5 detik)
    durasiPerWaktuSholatMs: 2500,

    // Jeda animasi naik/turun antar perpindahan baris (dalam milidetik)
    durasiAnimasiTransisiMs: 550
  },

  // 4. Daftar Urutan Waktu yang Ditampilkan pada Fase 4 (Kanan 2/3 Merah)
  // Key harus sesuai dengan nama properti jadwal: Imsak, Shubuh, Terbit, Dhuha, Dzuhur, Ashar, Maghrib, Isya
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

  // 6. Nama Bulan Masehi & Hijriyah (Tanpa tanda koma saat berjalan di Fase 3)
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
