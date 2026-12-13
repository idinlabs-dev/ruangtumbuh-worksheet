"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, Check, Dices, FileCheck2, Settings2, Target } from "lucide-react";
import { WorksheetSheet } from "./WorksheetSheet";
import { DEFAULT_CONFIG, generateWorksheet } from "@/lib/worksheet";

const finalSheet = generateWorksheet({ ...DEFAULT_CONFIG, topic: "pola", title: "Lanjutkan Pola", questionCount: 6, difficulty: "sedang", theme: "laut", seed: 50288 });

export function ProcessScene() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const leftX = useTransform(scrollYProgress, [0, 0.68], ["-28vw", "0vw"]);
  const rightX = useTransform(scrollYProgress, [0, 0.68], ["28vw", "0vw"]);
  const leftY = useTransform(scrollYProgress, [0, 0.68], [-65, 0]);
  const rightY = useTransform(scrollYProgress, [0, 0.68], [-50, 0]);
  const centerY = useTransform(scrollYProgress, [0, 0.68], [65, 0]);
  const leftRotate = useTransform(scrollYProgress, [0, 0.68], [-12, 0]);
  const rightRotate = useTransform(scrollYProgress, [0, 0.68], [12, 0]);
  const centerRotate = useTransform(scrollYProgress, [0, 0.68], [0, 0]);
  const sideScale = useTransform(scrollYProgress, [0.45, 0.8], [1, 0.78]);
  const sideOpacity = useTransform(scrollYProgress, [0.58, 0.82], [1, 0]);
  const finalScale = useTransform(scrollYProgress, [0.55, 0.9], [0.92, 1.12]);
  const finalRadius = useTransform(scrollYProgress, [0.55, 0.9], [24, 3]);
  const captionOpacity = useTransform(scrollYProgress, [0.72, 0.9], [0, 1]);
  const lineOne = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const lineTwo = useTransform(scrollYProgress, [0.28, 0.62], [0, 1]);
  const lineThree = useTransform(scrollYProgress, [0.58, 0.9], [0, 1]);

  const cardClass = "absolute left-1/2 top-1/2 aspect-[0.73] w-[48vw] max-w-[300px] -translate-x-1/2 -translate-y-1/2 overflow-hidden border border-[#0093dd]/15 bg-white shadow-[0_25px_70px_rgba(15,45,82,0.14)] sm:w-[31vw] lg:w-[22vw]";
  return <section ref={ref} id="cara-kerja" className="relative h-[185svh] bg-[#fff3b0]">
    <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
      <div className="pointer-events-none absolute -left-[5vw] top-[5%] font-display text-[24vw] font-black leading-none tracking-[-0.08em] text-[#0f2d52]/[0.05]">1·2·3</div>
      <div className="relative mx-auto grid w-full max-w-[1400px] gap-6 px-6 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-12">
        <div className="relative z-20 pt-16 lg:pt-0">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#0077b6]">Cara kerja · tiga langkah</p>
          <h2 className="max-w-xl font-display text-[clamp(2.7rem,5vw,5.5rem)] leading-[0.94] tracking-[-0.05em] text-[#0f2d52]">Dari “mau belajar apa?”<br /><em className="font-normal text-[#e63946]">menjadi siap cetak.</em></h2>
          <p className="mt-5 max-w-md text-sm leading-6 text-[#3f5873]">Tidak ada template kaku. Setiap keputusan mengubah isi, ritme, dan tampilan lembar yang sama.</p>
          <div className="mt-8 hidden max-w-md space-y-4 lg:block">{[
            { title: "Pilih tujuan", text: "Numerasi, literasi, motorik, atau logika.", progress: lineOne },
            { title: "Atur ritme anak", text: "Tantangan, jumlah soal, nama, dan tema.", progress: lineTwo },
            { title: "Cetak & dampingi", text: "PDF A4, kunci, dan ruang refleksi.", progress: lineThree },
          ].map((step, index) => <div key={step.title} className="relative border-l border-[#0f2d52]/20 pl-5"><motion.span style={reduced ? { scaleY: 1 } : { scaleY: step.progress }} className="absolute -left-px top-0 h-full w-0.5 origin-top bg-[#0093dd]" /><p className="flex items-center gap-2 text-sm font-black text-[#0f2d52]"><span className="text-[10px] text-[#e63946]">0{index + 1}</span>{step.title}</p><p className="mt-1 text-xs text-[#4b6582]">{step.text}</p></div>)}</div>
        </div>

        <div className="relative h-[48svh] min-h-[340px] lg:h-[72svh]">
          <motion.div style={reduced ? { x: "-25vw", y: -30, rotate: -8 } : { x: leftX, y: leftY, rotate: leftRotate, scale: sideScale, opacity: sideOpacity }} className={`${cardClass} z-10 rounded-3xl p-5 sm:p-7`}>
            <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e6f4ff] text-[#0093dd]"><Target size={19} /></span><span className="text-[9px] font-black uppercase tracking-widest text-[#6884a3]">Langkah 01</span></div>
            <h3 className="mt-5 font-display text-2xl text-[#0f2d52] sm:text-3xl">Mau belajar apa?</h3><p className="mt-2 text-[10px] leading-4 text-[#597799] sm:text-xs">Pilih aktivitas berdasarkan tujuan, bukan sekadar tema yang lucu.</p>
            <div className="mt-5 grid grid-cols-2 gap-2">{["Berhitung", "Suku kata", "Pola", "Menulis"].map((label, index) => <div key={label} className={`rounded-lg border p-2.5 text-[9px] font-bold sm:text-[10px] ${index === 2 ? "border-[#0093dd] bg-[#e6f4ff] text-[#0077b6]" : "border-[#dbe8f5] text-[#597799]"}`}>{label}{index === 2 && <Check size={10} className="float-right" />}</div>)}</div>
          </motion.div>
          <motion.div style={reduced ? { x: "25vw", y: -20, rotate: 8 } : { x: rightX, y: rightY, rotate: rightRotate, scale: sideScale, opacity: sideOpacity }} className={`${cardClass} z-20 rounded-3xl p-5 sm:p-7`}>
            <div className="flex items-center justify-between"><span className="grid h-10 w-10 place-items-center rounded-xl bg-[#ffe8ea] text-[#e63946]"><Settings2 size={19} /></span><span className="text-[9px] font-black uppercase tracking-widest text-[#6884a3]">Langkah 02</span></div>
            <h3 className="mt-5 font-display text-2xl text-[#0f2d52] sm:text-3xl">Sesuaikan ritme.</h3><p className="mt-2 text-[10px] leading-4 text-[#597799] sm:text-xs">Mulai dari yang bisa, lalu naikkan tantangan sedikit demi sedikit.</p>
            <div className="mt-5 space-y-3"><div><p className="text-[9px] font-bold text-[#6482a3]">TANTANGAN</p><div className="mt-2 flex rounded-lg bg-[#eef6ff] p-1 text-[9px] font-bold"><span className="flex-1 py-1.5 text-center text-[#6b86a3]">Mudah</span><span className="flex-1 rounded-md bg-white py-1.5 text-center text-[#0f2d52] shadow-sm">Sedang</span></div></div><div className="flex items-center justify-between rounded-lg border border-[#dbe8f5] p-3 text-[10px] font-bold text-[#0f2d52]"><span>8 aktivitas</span><Dices size={15} className="text-[#e63946]" /></div><div className="h-2 rounded-full bg-[#ffd52e]" /></div>
          </motion.div>
          <motion.div style={reduced ? { y: 35, scale: 0.88 } : { y: centerY, rotate: centerRotate, scale: finalScale, borderRadius: finalRadius }} className={`${cardClass} z-30`}>
            <WorksheetSheet worksheet={finalSheet} className="block h-auto w-full" />
          </motion.div>
          <motion.div style={reduced ? { opacity: 1 } : { opacity: captionOpacity }} className="absolute bottom-0 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[#0f2d52] px-4 py-2.5 text-[10px] font-bold text-white shadow-xl"><FileCheck2 size={14} className="text-[#ffd52e]" /> Lembar + kunci siap digunakan</motion.div>
        </div>
      </div>
      <div className="absolute bottom-5 right-6 flex items-center gap-2 text-[9px] font-bold uppercase tracking-[0.16em] text-[#0f2d52]/55 lg:right-12"><ArrowDown size={12} /> Gulir untuk menyatukan</div>
    </div>
  </section>;
}
