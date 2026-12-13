import type { TopicId } from "./worksheet";

export type CatalogCategory = "Numerasi" | "Literasi" | "Motorik" | "Logika";

export type CatalogItem = {
  slug: string;
  title: string;
  category: CatalogCategory;
  ages: string;
  minAge: number;
  maxAge: number;
  pages: number;
  activities: number;
  price: number;
  topic: TopicId;
  level: "mudah" | "sedang" | "tantangan";
  accent: string;
  soft: string;
  summary: string;
  description: string;
  skills: string[];
  includes: string[];
  bonus: string;
  badge?: string;
  buyUrl?: string;
  cover?: string;
};

export const CATALOG: CatalogItem[] = [
  {
    slug: "paket-worksheet-edukasi-anak",
    title: "Paket Worksheet Edukasi Anak",
    category: "Motorik",
    ages: "3–7 tahun",
    minAge: 3,
    maxAge: 7,
    pages: 10,
    activities: 10,
    price: 20000,
    topic: "berhitung",
    level: "mudah",
    accent: "#e63946",
    soft: "#fff0f2",
    summary: "Worksheet siap cetak: tracing, mengenal bentuk, berhitung, dan motorik halus untuk anak usia dini.",
    description: "Paket worksheet edukasi anak siap cetak 10 halaman A4 untuk orang tua, guru, dan pendidik. Aktivitas tracing, mengenal bentuk, berhitung, dan motorik halus yang seru — file PDF langsung bisa diunduh setelah pembayaran, tinggal cetak dan pakai.",
    skills: ["Motorik halus", "Mengenal bentuk", "Berhitung awal"],
    includes: ["10 halaman worksheet A4 siap cetak", "Aktivitas tracing & bentuk", "Latihan berhitung bergambar", "File PDF langsung unduh"],
    bonus: "Siap cetak berulang untuk latihan di rumah atau kelas.",
    badge: "Siap cetak",
    buyUrl: "https://lynk.id/idincode/nmx4k4j33jwl",
    cover: "/images/worksheet-edukasi-anak.jpg",
  },
  {
    slug: "petualangan-angka-1-10",
    title: "Petualangan Angka 1–10",
    category: "Numerasi",
    ages: "4–6 tahun",
    minAge: 4,
    maxAge: 6,
    pages: 28,
    activities: 7,
    price: 29000,
    topic: "berhitung",
    level: "mudah",
    accent: "#e63946",
    soft: "#ffe8ea",
    summary: "Mengenal kuantitas lewat benda konkret, pilihan jawaban, dan kartu angka.",
    description: "Paket pengenalan bilangan yang bergerak dari benda nyata ke simbol angka. Anak menghitung, membandingkan banyak benda, lalu menghubungkannya dengan lambang bilangan tanpa langsung dibebani operasi hitung.",
    skills: ["Korespondensi satu-satu", "Subitizing 1–5", "Mengenal lambang bilangan"],
    includes: ["12 lembar hitung & pilih", "6 lembar lebih banyak/sedikit", "6 lembar pasangan kuantitas", "4 halaman kunci & panduan"],
    bonus: "Kartu angka 1–10 yang dapat digunting untuk permainan kelompok.",
    badge: "Paling disukai",
  },
  {
    slug: "tambah-tambah-asik",
    title: "Tambah-Tambah Asik",
    category: "Numerasi",
    ages: "5–8 tahun",
    minAge: 5,
    maxAge: 8,
    pages: 36,
    activities: 8,
    price: 39000,
    topic: "penjumlahan",
    level: "sedang",
    accent: "#0093dd",
    soft: "#e3f3ff",
    summary: "Penjumlahan visual sampai 20 dengan strategi berhitung lanjut dan garis bilangan.",
    description: "Anak tidak hanya mencari hasil, tetapi melihat proses menggabungkan dua kelompok. Variasi soal meliputi hasil yang hilang, salah satu bilangan yang hilang, dan cerita pendek agar pemahaman tidak berhenti pada hafalan.",
    skills: ["Menggabungkan kuantitas", "Fakta penjumlahan sampai 20", "Menyelesaikan bagian yang hilang"],
    includes: ["14 lembar penjumlahan bergambar", "10 lembar garis bilangan", "8 lembar soal bagian hilang", "4 halaman kunci & panduan"],
    bonus: "Papan sepuluh (ten frame) siap cetak dan 20 kartu soal kelas.",
    badge: "Kurikulum bertahap",
  },
  {
    slug: "kurang-dan-buktikan",
    title: "Kurang & Buktikan",
    category: "Numerasi",
    ages: "6–9 tahun",
    minAge: 6,
    maxAge: 9,
    pages: 34,
    activities: 7,
    price: 39000,
    topic: "pengurangan",
    level: "sedang",
    accent: "#3b6be0",
    soft: "#e8efff",
    summary: "Memahami pengurangan sebagai mengambil, sisa, dan selisih—bukan trik hitung.",
    description: "Rangkaian latihan pengurangan sampai 20 dengan gambar yang dapat dicoret. Anak diajak memeriksa jawaban menggunakan penjumlahan balik sehingga strategi verifikasi tumbuh bersama kemampuan berhitung.",
    skills: ["Konsep mengambil dan sisa", "Pengurangan tanpa hasil negatif", "Memeriksa dengan operasi balik"],
    includes: ["12 lembar coret & hitung", "10 lembar cari selisih", "8 lembar bilangan yang hilang", "4 halaman kunci & panduan"],
    bonus: "Matras bukti hitung dan panduan pendampingan tanpa memberi jawaban.",
  },
  {
    slug: "naik-turun-bilangan",
    title: "Naik Turun Bilangan",
    category: "Logika",
    ages: "5–9 tahun",
    minAge: 5,
    maxAge: 9,
    pages: 30,
    activities: 6,
    price: 35000,
    topic: "bilangan",
    level: "tantangan",
    accent: "#d98200",
    soft: "#fff4cc",
    summary: "Melatih urutan, lompatan bilangan, dan arah hitung melalui pola yang beragam.",
    description: "Latihan urutan bilangan yang dimulai dari +1, berkembang ke lompatan 2, 5, dan 10, lalu berbalik arah. Posisi bagian kosong diacak agar anak membaca seluruh pola, bukan selalu menebak angka terakhir.",
    skills: ["Hitung maju dan mundur", "Skip counting", "Mengenali aturan sebuah deret"],
    includes: ["10 lembar urutan naik", "8 lembar urutan turun", "8 lembar lompatan bilangan", "4 halaman kunci & panduan"],
    bonus: "Ular bilangan panjang untuk sudut numerasi kelas.",
  },
  {
    slug: "suku-kata-pertamaku",
    title: "Suku Kata Pertamaku",
    category: "Literasi",
    ages: "5–8 tahun",
    minAge: 5,
    maxAge: 8,
    pages: 40,
    activities: 9,
    price: 42000,
    topic: "suku-kata",
    level: "sedang",
    accent: "#e04084",
    soft: "#ffe8f2",
    summary: "Merangkai suku kata menjadi kata bermakna dengan pilihan visual yang jelas.",
    description: "Paket membaca permulaan berbasis kata-kata yang dekat dengan keseharian anak Indonesia. Latihan berpindah dari melengkapi awal kata ke akhir kata, kemudian membaca dan memilah kata yang benar.",
    skills: ["Kesadaran fonologis", "Membaca suku kata terbuka", "Memahami kata dalam konteks"],
    includes: ["16 lembar lengkapi suku kata", "10 lembar rangkai kata", "8 lembar baca & pilah", "6 halaman kunci & panduan"],
    bonus: "48 kartu suku kata untuk permainan stasiun literasi.",
    badge: "Ramah pemula",
  },
  {
    slug: "jejak-huruf-dan-kata",
    title: "Jejak Huruf & Kata",
    category: "Motorik",
    ages: "4–7 tahun",
    minAge: 4,
    maxAge: 7,
    pages: 44,
    activities: 8,
    price: 42000,
    topic: "menulis",
    level: "mudah",
    accent: "#008fb3",
    soft: "#e2f7fc",
    summary: "Latihan pramenulis, huruf besar–kecil, dan kata dengan garis bantu konsisten.",
    description: "Dirancang untuk tangan kecil: ruang latihan lega, contoh sekali di awal, dan pengulangan yang tidak terasa padat. Urutan huruf dikelompokkan menurut kemiripan gerakan, bukan sekadar abjad.",
    skills: ["Kontrol pensil", "Pembentukan huruf", "Menyalin kata sederhana"],
    includes: ["8 lembar pemanasan garis", "26 lembar pasangan huruf", "6 lembar jejak kata", "4 halaman panduan"],
    bonus: "Panduan posisi duduk, genggaman pensil, dan lembar observasi pekanan.",
  },
  {
    slug: "pola-bentuk-nusantara",
    title: "Pola Bentuk Nusantara",
    category: "Logika",
    ages: "4–8 tahun",
    minAge: 4,
    maxAge: 8,
    pages: 32,
    activities: 7,
    price: 37000,
    topic: "pola",
    level: "sedang",
    accent: "#109b6c",
    soft: "#e3f8ef",
    summary: "Menemukan unit pengulang AB sampai ABC melalui bentuk dan warna yang berani.",
    description: "Pola bentuk menjadi jalan masuk menuju aljabar awal. Anak menandai unit yang berulang, memprediksi bentuk berikutnya, lalu membuat pola sendiri dan menjelaskan aturannya kepada pendamping.",
    skills: ["Mengenali unit pengulang", "Prediksi visual", "Menjelaskan aturan sederhana"],
    includes: ["10 lembar pola AB/ABB", "10 lembar pola ABC", "8 lembar buat pola sendiri", "4 halaman kunci & panduan"],
    bonus: "Set bentuk potong berwarna dan versi hemat tinta.",
    badge: "Termasuk versi B/W",
  },
  {
    slug: "misi-hitung-angkasa",
    title: "Misi Hitung Angkasa",
    category: "Numerasi",
    ages: "7–9 tahun",
    minAge: 7,
    maxAge: 9,
    pages: 38,
    activities: 8,
    price: 45000,
    topic: "penjumlahan",
    level: "tantangan",
    accent: "#6352d9",
    soft: "#eeebff",
    summary: "Paket tantangan campuran untuk anak yang siap berpikir dua langkah.",
    description: "Misi numerasi dengan bilangan yang hilang, deret turun, dan soal campuran. Cocok sebagai pengayaan, pekerjaan mandiri, atau tantangan akhir pekan bagi anak yang telah menguasai fakta dasar.",
    skills: ["Kelancaran fakta dasar", "Penalaran bagian–keseluruhan", "Ketekunan menyelesaikan masalah"],
    includes: ["12 lembar bilangan hilang", "10 lembar campuran", "10 lembar misi berwaktu opsional", "6 halaman kunci & panduan"],
    bonus: "Peta progres misi dan sertifikat penyelesaian yang dapat dipersonalisasi.",
    badge: "Pengayaan",
  },
];

export const CATEGORY_LABELS = ["Semua", "Numerasi", "Literasi", "Motorik", "Logika"] as const;

export function formatRupiah(value: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}
