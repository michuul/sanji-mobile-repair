// Realistic Indonesian dummy data for Sanji Mobile Repair prototype

window.SANJI_DATA = {
  vehicles: [
    {
      id: 'motor',
      type: 'motor',
      name: 'Honda Vario 160 CBS',
      category: 'Motor Matic',
      plate: 'B 4821 SNJ',
      year: '2024',
      image: 'assets/illustrations/vehicle-motor-matic.svg',
      lastService: '12 Des 2026 · Tambal Ban Tubeless',
    },
    {
      id: 'mobil',
      type: 'mobil',
      name: 'Toyota Avanza 1.5 G',
      category: 'Mobil MPV',
      plate: 'B 1234 KLM',
      year: '2023',
      image: 'assets/illustrations/vehicle-car-mpv.svg',
      lastService: '25 Des 2026 · Jumper Aki & Cek Voltase',
    },
  ],

  gpsPresets: [
    { id: 'scbd', label: 'Jl. Jend. Sudirman Kav. 52, SCBD JakSel', distanceKm: 1.4, etaMin: 12, zone: 'Area Kota' },
    { id: 'tol', label: 'Bahu Jalan Tol Jagorawi KM 18 (Arah Bogor)', distanceKm: 6.2, etaMin: 19, zone: 'Jalur Tol 24J' },
    { id: 'touring', label: 'Jalur Touring Malam · Puncak Pass KM 84', distanceKm: 11.5, etaMin: 28, zone: 'Luar Kota' },
    { id: 'bsd', label: 'Jl. Boulevard BSD City, Tangerang Selatan', distanceKm: 3.8, etaMin: 15, zone: 'Area Kota' },
  ],

  calloutRatePerKm: 5000, // Rp5.000 / km

  services: {
    motor: [
      { id: 'm-ban', name: 'Tambal Ban Tubeless Motor', desc: 'Cek tekanan angin & pentil · ±15 mnt', price: 35000, partEstimate: 10000, icon: 'tire-flat', badge: 'Populer' },
      { id: 'm-aki', name: 'Jumper & Cek Aki Motor', desc: 'Tes voltase & sistem pengisian · ±15 mnt', price: 55000, partEstimate: 0, icon: 'battery-jumper', badge: 'Tarif Resmi' },
      { id: 'm-oli', name: 'Ganti Oli di Tempat (Matic)', desc: 'Oli sintetis 0.8L + cek filter · ±20 mnt', price: 45000, partEstimate: 58000, icon: 'oil-drop', badge: 'Tarif Resmi' },
      { id: 'm-mesin', name: 'Scan Injeksi & Check Engine', desc: 'Diagnosa ECU / sensor FI · ±25 mnt', price: 95000, partEstimate: 0, icon: 'check-engine', badge: 'Tarif Resmi' },
      { id: 'm-tow', name: 'Evakuasi Towing Motor', desc: 'Angkut ke bengkel resmi (radius 10 km)', price: 140000, partEstimate: 0, icon: 'towing-truck', badge: '24 Jam' },
    ],
    mobil: [
      { id: 'c-ban', name: 'Tambal Ban Tubeless Mobil', desc: 'Plus cek tekanan 4 roda · ±20 mnt', price: 75000, partEstimate: 15000, icon: 'tire-flat', badge: 'Tarif Resmi' },
      { id: 'c-aki', name: 'Jumper Aki Mobil 12V', desc: 'Tes beban aki & alternator · ±15 mnt', price: 120000, partEstimate: 0, icon: 'battery-jumper', badge: 'Populer' },
      { id: 'c-obd', name: 'Scan Check Engine / OBD2', desc: 'Laporan kode error digital · ±30 mnt', price: 150000, partEstimate: 0, icon: 'check-engine', badge: 'Tarif Resmi' },
      { id: 'c-oli', name: 'Ganti Oli Mesin di Lokasi', desc: 'Full synthetic 4L + filter oli · ±35 mnt', price: 110000, partEstimate: 285000, icon: 'oil-drop', badge: 'Tarif Resmi' },
      { id: 'c-tow', name: 'Derek Flatbed / Towing 24 Jam', desc: 'Armada resmi · radius awal 10 km', price: 290000, partEstimate: 0, icon: 'towing-truck', badge: '24 Jam' },
    ],
  },

  mechanics: {
    mobil: {
      name: 'Budi Santoso',
      idCode: 'SNJ-MKN-042',
      role: 'Senior Mekanik Keliling · Roda 4',
      fleetNo: 'Van Servis · B 9184 SNJ',
      rating: '4.9',
      jobs: '342',
      phone: '0812-8800-0421',
      avatar: 'assets/illustrations/mechanic-avatar-1.svg',
    },
    motor: {
      name: 'Arif Hidayat',
      idCode: 'SNJ-MKN-019',
      role: 'Spesialis Motor Matic & Injeksi',
      fleetNo: 'Motor Servis · B 6120 SNJ',
      rating: '4.9',
      jobs: '518',
      phone: '0812-8800-0194',
      avatar: 'assets/illustrations/mechanic-avatar-2.svg',
    },
  },

  trackingStages: [
    { key: 'search',  title: 'Mencari Armada',   short: 'Cari',     badge: 'Mencari Armada',  badgeColor: 'blue',  desc: 'Sistem memverifikasi mekanik internal terdekat dari koordinat GPS Anda.' },
    { key: 'enroute', title: 'Menuju Lokasi',    short: 'Meluncur', badge: 'Sedang Meluncur', badgeColor: 'amber', desc: 'Mekanik resmi membawa peralatan lengkap & estimasi tarif yang telah dikunci.' },
    { key: 'check',   title: 'Pengecekan',       short: 'Cek',      badge: 'Pengecekan',      badgeColor: 'blue',  desc: 'Pemeriksaan teknis & konfirmasi ulang suku cadang sebelum pengerjaan.' },
    { key: 'repair',  title: 'Pengerjaan',       short: 'Kerja',    badge: 'Pengerjaan',      badgeColor: 'red',   desc: 'Proses perbaikan berjalan sesuai SOP resmi Sanji Mobile Repair.' },
    { key: 'done',    title: 'Selesai',          short: 'Selesai',  badge: 'Selesai',         badgeColor: 'green', desc: 'Kendaraan siap jalan! Nota digital & garansi resmi otomatis aktif.' },
  ],

  paymentMethods: [
    { id: 'qris', label: 'QRIS Instan', desc: 'Bebas biaya admin · BCA, GoPay, OVO, Dana', icon: 'qris' },
    { id: 'ewallet', label: 'E-Wallet', desc: 'GoPay, OVO, ShopeePay, LinkAja', icon: 'wallet' },
    { id: 'transfer', label: 'Transfer Virtual Account', desc: 'BCA, Mandiri, BNI, BRI', icon: 'bank' },
    { id: 'cash', label: 'Tunai ke Mekanik', desc: 'Bayar pas setelah pengerjaan selesai', icon: 'cash' },
  ],

  initialHistory: [
    {
      id: 'SNJ-2026-0819',
      date: '12 Des 2026 · 20:15 WIB',
      vehicle: 'Honda Vario 160 CBS (B 4821 SNJ)',
      services: ['Tambal Ban Tubeless Motor'],
      mechanic: 'Arif Hidayat (SNJ-MKN-019)',
      location: 'Jl. Boulevard BSD City, TangSel',
      total: 64000,
      payment: 'QRIS Instan',
      status: 'Selesai',
      warrantyStatus: 'Garansi Aktif · Sisa 1 Hari / 500 km',
      warrantyActive: true,
    },
    {
      id: 'SNJ-2026-0744',
      date: '02 Nov 2026 · 07:40 WIB',
      vehicle: 'Toyota Avanza 1.5 G (B 1234 KLM)',
      services: ['Ganti Oli Mesin di Lokasi'],
      mechanic: 'Budi Santoso (SNJ-MKN-042)',
      location: 'Jl. Jend. Sudirman Kav. 52, SCBD',
      total: 405000,
      payment: 'Transfer Virtual Account',
      status: 'Selesai',
      warrantyStatus: 'Garansi Berakhir (30 Hari)',
      warrantyActive: false,
    },
  ],
};
