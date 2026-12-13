"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Check, GraduationCap, House, Palette, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const AUDIENCES = [
  {
    id: "orang-tua", label: "Orang tua", icon: House, eyebrow: "Di meja makan atau sebelum tidur", title: "Pendampingan 15 menit, tanpa drama.",
    description: "Satu lembar dengan satu tujuan membantu anak menyelesaikan sesi tanpa merasa dikejar. Mulai dari level mudah, berikan waktu untuk berpikir, lalu bicarakan strategi—bukan hanya jumlah jawaban benar.",
    bullets: ["Nama anak tercetak otomatis untuk rasa memiliki", "Bantuan visual pada level awal", "Kunci terpisah agar lembar anak tetap bersih"],
    prompt: "Coba tanyakan, “Bagaimana kamu tahu?” sebelum membetulkan jawabannya.",
  },
  {
    id: "guru", label: "Guru & pendidik", icon: GraduationCap, eyebrow: "Untuk kelas yang tidak seragam", title: "Satu tujuan, beberapa tingkat tantangan.",
    description: "Buat master untuk seluruh kelas, lalu hasilkan variasi mudah dan tantangan dengan tujuan yang sama. Nomor soal dan kunci tetap konsisten sehingga diskusi kelas serta pemeriksaan menjadi lebih ringkas.",
    bullets: ["Mode hitam-putih untuk fotokopi hemat tinta", "6–12 aktivitas untuk durasi berbeda", "Nama sekolah dan kelas dapat dipersonalisasi"],
    prompt: "Gunakan kolom “Ceritakan caramu” sebagai pintu masuk asesmen formatif.",
  },
  {
    id: "kreator", label: "Kreator edukasi", icon: Palette, eyebrow: "Untuk komunitas dan produk digital", title: "Lembar orisinal dengan identitas Anda.",
    description: "Susun seri berdasarkan usia dan keterampilan, gunakan merek sendiri, lalu ekspor PDF vektor yang tajam. Variasi seed membantu membuat seri latihan berbeda tanpa menyalin-pindahkan soal secara manual.",
    bullets: ["Nama merek dapat diganti pada setiap lembar", "Empat tema dan versi siap fotokopi", "Tautan konfigurasi memudahkan dokumentasi seri"],
    prompt: "Anda dapat memasarkan lembar yang Anda susun; template Studio dan paket katalog tidak boleh dijual ulang apa adanya.",
  },
];

export function Audience() {
  const [active, setActive] = useState(0);
  const item = AUDIENCES[active] ?? AUDIENCES[0];
  return <section id="untuk-anda" className="overflow-hidden bg-white py-20 sm:py-28">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Reveal className="mb-10 max-w-3xl"><p className="mb-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0093dd]">Dibuat untuk ekosistem belajar</p><h2 className="font-display text-4xl leading-[1.02] tracking-[-0.04em] text-[#0f2d52] sm:text-5xl lg:text-6xl">Anak bertumbuh.<br /><em className="font-normal text-[#e63946]">Orang dewasa ikut belajar.</em></h2></Reveal>
      <div className="grid overflow-hidden rounded-[28px] border border-[#d6e7f7] bg-[#f7fbff] lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="relative min-h-[330px] overflow-hidden lg:min-h-[660px]" y={0}>
          <Image src="https://images.pexels.com/photos/8055130/pexels-photo-8055130.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=1200&w=1000" alt="Ayah mendampingi anak menulis di meja belajar" fill sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f2d52]/80 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white sm:p-8"><Quote size={28} className="mb-4 text-[#ffd52e]" /><p className="max-w-md font-display text-2xl leading-tight sm:text-3xl">“Yang penting bukan cepat selesai, tetapi anak berani mencoba lagi.”</p><p className="mt-4 text-[10px] text-white/65">Foto: Annushka Ahuja / Pexels</p></div>
        </Reveal>
        <div className="flex flex-col p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#e6f2fc] p-1.5">{AUDIENCES.map((audience, index) => <button key={audience.id} onClick={() => setActive(index)} className={`relative flex min-h-14 items-center justify-center gap-2 rounded-xl px-2 text-[10px] font-bold transition sm:text-xs ${active === index ? "text-white" : "text-[#456689] hover:bg-white/70"}`}>{active === index && <motion.span layoutId="audience-tab" className="absolute inset-0 rounded-xl bg-[#0093dd]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}<audience.icon size={15} className="relative hidden sm:block" /><span className="relative">{audience.label}</span></button>)}</div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={item.id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -15 }} transition={{ duration: 0.25 }} className="flex flex-1 flex-col pt-8 sm:pt-10">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#e63946]">{item.eyebrow}</p><h3 className="mt-3 max-w-lg font-display text-3xl leading-[1.04] tracking-[-0.03em] text-[#0f2d52] sm:text-4xl">{item.title}</h3><p className="mt-5 text-sm leading-7 text-[#486584]">{item.description}</p>
              <ul className="mt-6 space-y-3">{item.bullets.map((bullet, index) => <motion.li key={bullet} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.12 + index * 0.06 }} className="flex items-start gap-3 text-xs leading-5 text-[#2c4a6b]"><span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#e3f2ff] text-[#0093dd]"><Check size={11} strokeWidth={3} /></span>{bullet}</motion.li>)}</ul>
              <div className="mt-auto pt-8"><div className="rounded-2xl bg-[#fff8dc] p-4 text-xs leading-5 text-[#486584]"><strong className="mb-1 block text-[#0f2d52]">Catatan pendamping</strong>{item.prompt}</div><a href="#studio" className="mt-5 inline-flex items-center gap-2 text-sm font-black text-[#0093dd] transition hover:gap-3">Buat lembar untuk {item.label.toLowerCase()} <ArrowRight size={16} /></a></div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-16 grid gap-8 border-t border-[#dbe9f6] pt-10 sm:grid-cols-3">{[
        { number: "01", title: "Konkret sebelum abstrak", text: "Benda, bentuk, dan garis bantu mendahului simbol agar anak memahami makna di balik jawaban." },
        { number: "02", title: "Tantangan yang pas", text: "Rentang bilangan dan bentuk soal berubah per level; bukan sekadar memperbanyak jumlah latihan." },
        { number: "03", title: "Refleksi setelah selesai", text: "Ruang untuk menceritakan strategi membantu anak membangun kesadaran atas cara berpikirnya." },
      ].map((principle, index) => <Reveal key={principle.number} delay={index * 0.09}><span className="text-[10px] font-black tracking-widest text-[#e63946]">{principle.number}</span><h3 className="mt-3 font-display text-2xl text-[#0f2d52]">{principle.title}</h3><p className="mt-3 text-xs leading-6 text-[#547190]">{principle.text}</p></Reveal>)}</div>
    </div>
  </section>;
}
