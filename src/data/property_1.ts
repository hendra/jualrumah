// === DATA FINAL PEMILIK (edit di sini saja) ===
export const property = {
  title: "Jual Rumah Cimahi Utara Rp1,6 M Nego | Alam Asri Residence LT 163 SHM Siap Huni",
  description: "Rumah dijual di Alam Asri Residence, Citeureup, Cimahi Utara: LT 163 m2 LB 130 m2, 2 KT 1 KM, SHM, hadap timur, renovasi 2026, furnished sebagian, listrik 4400 watt, air artesis, carport luas, taman belakang private. Sekitar 500 m dari Pemkot Cimahi. Harga Rp1,6 miliar nego, survei via WhatsApp pemilik.",
  priceLabel: "Rp1,6 Miliar (Nego)",
  priceIDR: 1600000000,
  address: "Alam Asri Residence, Jl. Ciawitali, Citeureup",
  city: "Cimahi", district: "Cimahi Utara", region: "Jawa Barat", postalCode: "40512",
  lat: -6.869065, lng: 107.550747,
  whatsapp: "6281932078901",
  beds: 2, baths: 1, landArea: 163, buildingArea: 130,
  certificate: "SHM", electricity: "4400 watt", water: "Artesis",
  facing: "Timur", built: 2015, renovated: 2026, furnished: "Sebagian",
};
export const waLink = (msg="Halo, saya tertarik rumah Rp1,6 M di Alam Asri Residence, Cimahi Utara (LT 163/LB 130, SHM). Boleh info detail dan jadwal survei?") =>
  `https://wa.me/${property.whatsapp}?text=${encodeURIComponent(msg)}`;
