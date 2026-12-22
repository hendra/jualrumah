// === EDIT SEMUA DATA DI SINI SAJA ===
export const property = {
  title: "Jual Rumah Siap Huni di Bandung | Carport Luas, Taman Belakang Private",
  description: "Rumah dijual di Bandung siap huni: fasad modern, carport berkanopi luas, ruang tamu & keluarga terang, kamar utama nyaman, shower rain + water heater, taman belakang private. Jadwalkan survei via WhatsApp.",
  priceLabel: "Hubungi untuk Harga Terbaik", // contoh: "Rp 1,25 Miliar (Nego)"
  priceIDR: 1250000000, // untuk schema & kalkulator KPR, sesuaikan
  city: "Bandung", region: "Jawa Barat", postalCode: "40100",
  lat: -6.9175, lng: 107.6191, // sesuaikan titik persis (jangan tampilkan alamat lengkap publik bila privasi)
  whatsapp: "6281234567890", // GANTI nomor WA pemilik
  beds: 3, baths: 2, landArea: 120, buildingArea: 90, // GANTI LT/LB/KT/KM asli
};
export const waLink = (msg="Halo, saya tertarik rumah dijual di Bandung. Boleh info harga, LT/LB, dan jadwal survei?") =>
  `https://wa.me/${property.whatsapp}?text=${encodeURIComponent(msg)}`;
