"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const LINKS = [
  { href: "#paket", label: "Paket belajar" },
  { href: "#cara-kerja", label: "Cara kerja" },
  { href: "#untuk-anda", label: "Untuk Anda" },
  { href: "#faq", label: "Tanya jawab" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return <a href="#beranda" aria-label="LibraryRoxy, kembali ke beranda" className={`group inline-flex items-center gap-2.5 font-black tracking-[-0.04em] ${light ? "text-white" : "text-[#0f2d52]"}`}>
    <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true"><rect width="34" height="34" rx="11" fill={light ? "#FFD52E" : "#0093DD"} /><path d="M17 25V13M17 17c-5 0-8-3-8-8 5 0 8 3 8 8Zm0 4c5 0 8-3 8-8-5 0-8 3-8 8Z" stroke={light ? "#0F2D52" : "#FFFFFF"} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <span className="text-[19px]">Library<span className={light ? "text-[#ffd52e]" : "text-[#0093dd]"}>Roxy</span></span>
  </a>;
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return <>
    <header className="absolute left-0 right-0 top-0 z-50 px-5 pt-5 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between">
        <Logo />
        <nav className="hidden items-center gap-7 rounded-full border border-[#0093dd]/15 bg-white/80 px-6 py-3 shadow-[0_6px_24px_rgba(0,147,221,0.08)] backdrop-blur-md lg:flex" aria-label="Navigasi utama">
          {LINKS.map((link) => <a key={link.href} href={link.href} className="text-xs font-bold text-[#1e477a] transition hover:text-[#e63946]">{link.label}</a>)}
        </nav>
        <a href="#studio" className="hidden h-11 items-center gap-2 rounded-full bg-[#0093dd] px-5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(0,147,221,0.25)] transition hover:-translate-y-0.5 hover:bg-[#0077b6] sm:inline-flex">Buka Studio <ArrowUpRight size={15} /></a>
        <button onClick={() => setOpen(true)} aria-label="Buka menu" className="grid h-11 w-11 place-items-center rounded-full border border-[#0093dd]/20 bg-white/85 text-[#0f2d52] backdrop-blur lg:hidden"><Menu size={20} /></button>
      </div>
    </header>
    <AnimatePresence>
      {open && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[90] bg-[#0093dd] p-6 text-white lg:hidden">
        <motion.div initial={{ clipPath: "circle(0% at 90% 5%)" }} animate={{ clipPath: "circle(145% at 90% 5%)" }} exit={{ clipPath: "circle(0% at 90% 5%)" }} transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }} className="flex h-full flex-col">
          <div className="flex items-center justify-between"><Logo light /><button onClick={() => setOpen(false)} aria-label="Tutup menu" className="grid h-11 w-11 place-items-center rounded-full border border-white/25"><X size={20} /></button></div>
          <nav className="my-auto flex flex-col gap-2" aria-label="Navigasi seluler">{LINKS.map((link, index) => <motion.a key={link.href} href={link.href} onClick={() => setOpen(false)} initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + index * 0.06 }} className="border-b border-white/20 py-5 font-display text-4xl">{link.label}</motion.a>)}</nav>
          <a href="#studio" onClick={() => setOpen(false)} className="flex h-14 items-center justify-center gap-2 rounded-full bg-[#ffd52e] text-sm font-black text-[#0f2d52]">Buat worksheet gratis <ArrowUpRight size={17} /></a>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </>;
}
