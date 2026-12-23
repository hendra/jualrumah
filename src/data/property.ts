// === DATA FINAL PEMILIK (edit di sini saja) ===
export const property = {
  title: "Jual Rumah Cimahi Utara Rp1,6 M Nego | LT 163 SHM",
  description:
    "Rumah siap huni di Alam Asri Residence, Citeureup, Cimahi Utara: LT 163 m², LB 130 m², 2 KT, SHM, renovasi 2026, taman belakang, ±500 m dari Pemkot Cimahi. Survei via WA.",
  priceLabel: "Rp1,6 Miliar (Nego)",
  priceIDR: 1600000000,
  address: "Alam Asri Residence, Jl. Ciawitali, Citeureup",
  city: "Cimahi",
  district: "Cimahi Utara",
  region: "Jawa Barat",
  postalCode: "40512",
  lat: -6.869065,
  lng: 107.550747,
  beds: 2,
  baths: 1,
  landArea: 163,
  buildingArea: 130,
  certificate: "SHM",
  electricity: "4400 watt",
  water: "Artesis",
  facing: "Timur",
  built: 2015,
  renovated: 2026,
  furnished: "Sebagian",
};

export const DEFAULT_WA_MSG =
  "Halo, saya tertarik rumah Rp1,6 M di Alam Asri Residence, Cimahi Utara (LT 163/LB 130, SHM). Boleh info detail dan jadwal survei?";

// Encoded (+7 char code shift) so static HTML/JS scrapers cannot harvest the raw number
export const WA_ENCODED = [61, 57, 63, 60, 58, 61, 61, 59, 64, 55, 61, 60, 56];

export const faqs: [string, string][] = [
  [
    "Berapa harga rumah di Alam Asri Residence Cimahi Utara ini?",
    "Rp1,6 miliar nego untuk LT 163 m² dan LB 130 m², 2 kamar tidur, 1 kamar mandi, SHM, hadap timur, renovasi 2026, furnished sebagian. Harga per m² tanah sekitar Rp9,8 juta.",
  ],
  [
    "Di mana lokasi persisnya?",
    "Alam Asri Residence, Jl. Ciawitali, Citeureup, Kecamatan Cimahi Utara, Kota Cimahi 40512. Sekitar 500 m dari Pemkot Cimahi dan sekitar 1,1 km dari RSUD Cibabat. Nomor rumah dibagikan via WhatsApp ke calon pembeli serius.",
  ],
  [
    "Apakah rumah ini siap huni?",
    "Ya. Bangunan 2015 yang direnovasi 2026, furnished sebagian, listrik 4400 watt, air artesis, AC terpasang, kamar mandi shower rain dan water heater. Tinggal bawa koper.",
  ],
  [
    "Apakah bisa KPR?",
    "Bisa dibantu proses KPR bank. Estimasi DP 20% sebesar Rp320 juta, tenor 20 tahun, bunga 6,5%, cicilan sekitar Rp9,54 juta per bulan. Angka final sesuai persetujuan dan penilaian bank. Coba kalkulator KPR di halaman ini.",
  ],
  [
    "Kenapa harganya menarik dibanding rumah lain di komplek ini?",
    "Listing pembanding di komplek yang sama LT 151 m² dan LB 72 m² ditawarkan Rp1,45 miliar. Rumah ini LB 130 m², hampir dua kali lipat bangunannya, selisih hanya Rp150 juta, plus taman belakang private dari LT 163 m².",
  ],
  [
    "Bagaimana cara survei?",
    "Klik tombol WhatsApp, pesan sudah terisi otomatis. Pemilik langsung yang membalas untuk atur jadwal survei, info legalitas SHM, dan negosiasi.",
  ],
];
