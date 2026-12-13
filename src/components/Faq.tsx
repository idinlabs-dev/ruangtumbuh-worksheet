"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQS = [
  { question: "Untuk usia berapa worksheet RuangTumbuh?", answer: "Materi saat ini paling sesuai untuk anak usia 4–9 tahun, mulai dari pengenalan kuantitas 1–5 sampai operasi bilangan sampai 20 dan kata yang lebih panjang. Usia adalah panduan, bukan batas; pilih level berdasarkan kemampuan anak saat ini. Untuk anak yang baru mengenal pensil, mulailah dari Jejak Huruf dengan enam aktivitas." },
  { question: "Apakah setiap kali mengacak benar-benar menghasilkan soal baru?", answer: "Ya. Studio memakai generator deterministik dengan seed yang tercatat pada lembar. Seed baru mengubah bilangan, objek, posisi bagian kosong, urutan pilihan, kata, dan pola sesuai aturan topik. Seed yang sama dengan konfigurasi yang sama akan menghasilkan lembar yang sama—berguna saat Anda perlu mencetak ulang atau membagikannya." },
  { question: "Apa yang saya terima saat menekan Unduh PDF?", answer: "Anda menerima berkas PDF A4 potret berbasis vektor, tajam saat dicetak dan tidak berupa screenshot. Jika opsi kunci aktif, PDF berisi dua halaman: lembar anak dan kunci jawaban. Tombol Cetak membuka dialog printer perangkat; Anda juga dapat memilih “Simpan sebagai PDF” di sana sebagai alternatif." },
  { question: "Apakah perlu membuat akun atau membayar untuk Studio?", answer: "Tidak. Studio dapat digunakan tanpa akun dan tanpa biaya. Pengaturan terakhir disimpan di perangkat. Koleksi Saya memakai ID perangkat acak untuk menyimpan konfigurasi di server; jika server tidak dapat dihubungi, Studio memberi tahu Anda dan menyimpan salinan lokal, bukan berpura-pura berhasil menyinkronkan." },
  { question: "Bolehkah hasil worksheet digunakan di kelas atau dijual?", answer: "Lembar yang Anda susun sendiri melalui Studio boleh digunakan untuk kebutuhan rumah, kelas, komunitas, maupun sebagai bagian produk edukasi Anda. Anda dapat mengganti nama merek pada lembar. Yang tidak diperbolehkan adalah menjual ulang template Studio, mengklaim mesin generator sebagai milik Anda, atau menggandakan paket katalog berbayar apa adanya. Harga pada katalog merujuk pada paket lengkap, sedangkan tombol contoh hanya membuat satu lembar gratis." },
  { question: "Bagaimana agar hasil fotokopi tetap jelas dan hemat tinta?", answer: "Pilih Tampilan → Hemat tinta B/W. Seluruh aksen akan berubah menjadi skala abu-abu dengan kontras yang tetap terbaca. Cetak pada ukuran A4, skala 100% atau “Actual size”, dan gunakan kertas 80–100 gsm untuk menulis dengan pensil. Hindari mencetak dua halaman pada satu sisi karena garis bantu akan menjadi terlalu kecil." },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return <section id="faq" className="bg-[#ebf5ff] py-20 sm:py-28">
    <div className="mx-auto grid max-w-[1240px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.65fr_1.35fr] lg:px-12">
      <Reveal><p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0093dd]">Sebelum mulai</p><h2 className="font-display text-4xl leading-[1.02] tracking-[-0.04em] text-[#0f2d52] sm:text-5xl">Pertanyaan yang sering <em className="font-normal text-[#e63946]">mampir.</em></h2><p className="mt-5 max-w-sm text-sm leading-7 text-[#4c6988]">Jawaban langsung tentang generator, berkas, penyimpanan, dan penggunaan komersial.</p><a href="#studio" className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#0093dd] px-5 py-3 text-xs font-bold text-white transition hover:bg-[#0077b6]">Coba langsung <ArrowUpRight size={14} /></a></Reveal>
      <Reveal delay={0.1} className="border-t border-[#c4ddf4]">
        {FAQS.map((faq, index) => <div key={faq.question} className="border-b border-[#c4ddf4]"><button onClick={() => setOpen(open === index ? null : index)} aria-expanded={open === index} className="flex w-full items-center justify-between gap-5 py-6 text-left"><span className="flex gap-4 text-sm font-bold leading-6 text-[#0f2d52] sm:text-base"><span className="mt-1 text-[9px] font-black text-[#e63946]">0{index + 1}</span>{faq.question}</span><span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition ${open === index ? "bg-[#0093dd] text-white" : "bg-white text-[#0093dd]"}`}>{open === index ? <Minus size={15} /> : <Plus size={15} />}</span></button><AnimatePresence initial={false}>{open === index && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden"><p className="max-w-2xl pb-7 pl-8 pr-10 text-xs leading-6 text-[#486584] sm:text-sm sm:leading-7">{faq.answer}</p></motion.div>}</AnimatePresence></div>)}
      </Reveal>
    </div>
  </section>;
}
