"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowRight, Check, Play, Star } from "lucide-react";
import { WorksheetSheet } from "./WorksheetSheet";
import { DEFAULT_CONFIG, generateWorksheet } from "@/lib/worksheet";

const heroSheet = generateWorksheet({ ...DEFAULT_CONFIG, title: "Penjumlahan Seru", topic: "penjumlahan", difficulty: "sedang", questionCount: 6, theme: "matahari", seed: 82614 });
const backSheet = generateWorksheet({ ...DEFAULT_CONFIG, title: "Rangkai Suku Kata", topic: "suku-kata", difficulty: "mudah", questionCount: 6, theme: "laut", seed: 19043 });

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const sheetY = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const sheetScale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const sheetRotate = useTransform(scrollYProgress, [0, 1], [0, 8]);
  const wordX = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const lines = ["Satu lembar.", "Satu langkah", "bertumbuh."];
  return <section ref={sectionRef} id="beranda" className="relative flex min-h-[100svh] items-center overflow-hidden bg-gradient-to-b from-[#dff1ff] via-[#f3f9ff] to-[#ffffff] pb-16 pt-28 sm:pt-32 lg:pb-10">
    <motion.div style={reduced ? undefined : { x: wordX }} className="pointer-events-none absolute -bottom-[2vw] left-0 whitespace-nowrap font-display text-[22vw] font-black leading-none tracking-[-0.08em] text-[#0093dd]/[0.05]">TUMBUH · TUMBUH</motion.div>
    <motion.div animate={reduced ? undefined : { y: [0, -16, 0], rotate: [12, 18, 12] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[7%] top-[13%] h-24 w-24 rounded-[30px] border-2 border-[#ffd52e]/60 bg-[#ffd52e]/20" />
    <motion.div animate={reduced ? undefined : { y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[12%] left-[3%] h-16 w-16 rounded-full border-2 border-dashed border-[#0093dd]/35 bg-[#0093dd]/5" />
    <div className="pointer-events-none absolute left-[47%] top-0 h-full w-px bg-[#0093dd]/10" />
    <div className="relative mx-auto grid w-full max-w-[1400px] items-center gap-12 px-6 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-4 lg:px-12">
      <motion.div style={reduced ? undefined : { y: copyY }} className="relative z-10 max-w-2xl">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#0093dd]/20 bg-white/80 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#0077b6] shadow-sm sm:text-[11px]"><span className="h-2 w-2 rounded-full bg-[#e63946]" /> Edukasi anak · usia 4–9 tahun</motion.div>
        <h1 className="font-display text-[clamp(3.5rem,6.4vw,6.8rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-[#0f2d52]">
          {lines.map((line, index) => <span key={line} className="block overflow-hidden pb-[0.08em]"><motion.span initial={reduced ? { y: 0 } : { y: "115%" }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.12 + index * 0.1, ease: [0.22, 1, 0.36, 1] }} className={`block ${index === 2 ? "font-normal italic text-[#e63946]" : ""}`}>{line}</motion.span></span>)}
        </h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55 }} className="mt-7 max-w-xl text-sm leading-7 text-[#3b5978] sm:text-base">Beragam materi pembelajaran, worksheet, dan aktivitas edukatif siap pakai untuk orang tua, guru, dan pendidik. Personalisasi dalam hitungan menit, cetak, lalu nikmati proses belajarnya.</motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.66 }} className="mt-8 flex flex-col gap-3 sm:flex-row">
          <a href="#studio" className="group inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#0093dd] px-7 text-sm font-bold text-white shadow-[0_12px_30px_rgba(0,147,221,0.28)] transition hover:-translate-y-1 hover:bg-[#0077b6]">Buat worksheet gratis <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ffd52e] text-[#0f2d52] transition-transform group-hover:rotate-[-35deg]"><ArrowRight size={15} /></span></a>
          <a href="#paket" className="inline-flex h-14 items-center justify-center gap-2 rounded-full border border-[#0093dd]/25 bg-white/80 px-7 text-sm font-bold text-[#0f2d52] transition hover:bg-white"><Play size={15} fill="currentColor" className="text-[#0093dd]" /> Jelajahi paket</a>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.7 }} className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-semibold text-[#456689]">{["Tanpa akun", "PDF A4 + kunci", "Versi hemat tinta"].map((item) => <span key={item} className="flex items-center gap-1.5"><span className="grid h-4 w-4 place-items-center rounded-full bg-[#d6efff] text-[#0093dd]"><Check size={10} strokeWidth={3} /></span>{item}</span>)}</motion.div>
      </motion.div>

      <motion.div style={reduced ? undefined : { y: sheetY, scale: sheetScale, rotate: sheetRotate }} className="relative mx-auto h-[500px] w-full max-w-[620px] sm:h-[650px] lg:h-[690px]">
        <motion.div initial={{ opacity: 0, y: 100, rotate: -16 }} animate={{ opacity: 1, y: 0, rotate: -10 }} transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }} className="absolute left-[1%] top-[9%] w-[57%] overflow-hidden rounded-[5px] bg-white shadow-[0_30px_70px_rgba(0,147,221,0.16)] sm:left-[4%]">
          <WorksheetSheet worksheet={backSheet} className="block h-auto w-full" />
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 130, rotate: 13 }} animate={{ opacity: 1, y: 0, rotate: 5 }} transition={{ duration: 1.05, delay: 0.45, ease: [0.22, 1, 0.36, 1] }} className="absolute right-[4%] top-[3%] w-[65%] overflow-hidden rounded-[5px] bg-white shadow-[0_35px_90px_rgba(15,45,82,0.2)] sm:right-[7%]">
          <WorksheetSheet worksheet={heroSheet} className="block h-auto w-full" />
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white via-white/85 to-transparent" />
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", delay: 1 }} className="absolute bottom-[10%] left-[1%] rounded-2xl border border-[#0093dd]/15 bg-white/95 p-4 shadow-xl backdrop-blur-md sm:left-[3%]">
          <div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ffd52e] text-[#0f2d52]"><Star size={18} fill="currentColor" /></span><div><p className="text-[10px] font-bold uppercase tracking-wider text-[#5b7896]">Selalu baru</p><p className="mt-0.5 text-sm font-black text-[#0f2d52]">Soal + kunci otomatis</p></div></div>
        </motion.div>
        <motion.div animate={reduced ? undefined : { y: [0, -9, 0], rotate: [-4, 2, -4] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute right-0 top-[12%] hidden rounded-full bg-[#e63946] px-4 py-2 text-[10px] font-black uppercase tracking-[0.12em] text-white shadow-lg sm:block">Siap cetak!</motion.div>
      </motion.div>
    </div>
    <motion.a href="#paket" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }} className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#4b6b8f] lg:flex"><ArrowDown size={13} /> Gulir untuk menjelajah</motion.a>
  </section>;
}
