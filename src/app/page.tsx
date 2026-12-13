import { ArrowRight, ArrowUpRight, Check, FileDown, Layers3, Palette, ShieldCheck } from "lucide-react";
import { SiteHeader, Logo } from "@/components/SiteHeader";
import { Hero } from "@/components/Hero";
import { DigitalProductsBanner } from "@/components/DigitalProductsBanner";
import { Catalog } from "@/components/Catalog";
import { ProcessScene } from "@/components/ProcessScene";
import { WorksheetStudio } from "@/components/WorksheetStudio";
import { Audience } from "@/components/Audience";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return <main>
    <SiteHeader />
    <Hero />
    <section className="border-y border-[#0093dd]/12 bg-white" aria-label="Ringkasan fitur">
      <div className="mx-auto grid max-w-[1400px] grid-cols-2 px-5 sm:px-8 lg:grid-cols-4 lg:px-12">{[
        { icon: Layers3, value: "7 jenis", label: "Aktivitas terstruktur", color: "text-[#0093dd]" },
        { icon: FileDown, value: "A4 vektor", label: "PDF tajam + kunci", color: "text-[#e63946]" },
        { icon: Palette, value: "4 tema", label: "Warna & hemat tinta", color: "text-[#e59400]" },
        { icon: ShieldCheck, value: "Tanpa akun", label: "Langsung bisa berkarya", color: "text-[#109b6c]" },
      ].map((item, index) => <div key={item.value} className={`flex items-center gap-3 py-6 sm:gap-4 sm:py-7 ${index > 0 ? "lg:border-l lg:border-[#0093dd]/10 lg:pl-8" : ""} ${index % 2 === 1 ? "pl-4 lg:pl-8" : ""}`}><item.icon size={20} className={`shrink-0 ${item.color}`} /><div><p className="text-sm font-black text-[#0f2d52] sm:text-base">{item.value}</p><p className="mt-0.5 text-[9px] text-[#5c7896] sm:text-[11px]">{item.label}</p></div></div>)}</div>
    </section>
    <DigitalProductsBanner />
    <Catalog />
    <ProcessScene />
    <WorksheetStudio />
    <Audience />
    <Faq />
    <section className="relative overflow-hidden bg-[#0093dd] py-20 text-white sm:py-28">
      <div className="pointer-events-none absolute -right-24 -top-32 h-[420px] w-[420px] rounded-full border-[70px] border-white/15" />
      <div className="pointer-events-none absolute -bottom-20 left-[8%] h-52 w-52 rotate-12 rounded-[50px] border border-[#ffd52e]/35" />
      <Reveal className="relative mx-auto max-w-5xl px-5 text-center sm:px-8">
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffd52e]">Sore ini bisa jadi berbeda</p>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.055em]">Waktu belajar yang baik dimulai dari <em className="font-normal text-[#ffd52e]">satu lembar.</em></h2>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-white/85">Pilih tujuan, atur tantangan, dan buat worksheet pertama Anda. Gratis, tanpa akun, siap dalam hitungan menit.</p>
        <a href="#studio" className="group mx-auto mt-8 inline-flex h-14 items-center gap-3 rounded-full bg-[#ffd52e] px-7 text-sm font-black text-[#0f2d52] shadow-[0_14px_34px_rgba(15,45,82,0.22)] transition hover:-translate-y-1 hover:bg-[#ffe055]">Mulai berkarya sekarang <span className="grid h-7 w-7 place-items-center rounded-full bg-[#e63946] text-white transition-transform group-hover:rotate-[-35deg]"><ArrowRight size={15} /></span></a>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-4 text-[10px] font-semibold text-white/80">{["PDF benar-benar dapat diunduh", "Kunci otomatis", "Tersimpan di perangkat"].map((text) => <span key={text} className="flex items-center gap-1.5"><Check size={12} className="text-[#ffd52e]" />{text}</span>)}</div>
      </Reveal>
    </section>
    <footer className="bg-[#0f2d52] pb-8 pt-14 text-white">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-10 border-b border-white/15 pb-12 md:grid-cols-[1.4fr_0.8fr_0.8fr]">
          <div><Logo light /><p className="mt-5 max-w-sm text-xs leading-6 text-white/60">Materi, worksheet, dan aktivitas edukatif untuk membantu anak belajar dengan rasa ingin tahu—di rumah, di kelas, dan di komunitas.</p></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#ffd52e]">Jelajahi</p><nav className="mt-4 flex flex-col gap-3 text-xs text-white/75"><a href="#produk-digital" className="transition hover:text-white">Produk digital</a><a href="#paket" className="transition hover:text-white">Paket belajar</a><a href="#studio" className="transition hover:text-white">Worksheet Studio</a><a href="#cara-kerja" className="transition hover:text-white">Cara kerja</a><a href="#untuk-anda" className="transition hover:text-white">Untuk pendidik</a></nav></div>
          <div><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#ffd52e]">Informasi</p><nav className="mt-4 flex flex-col gap-3 text-xs text-white/75"><a href="#faq" className="transition hover:text-white">Lisensi penggunaan</a><a href="#faq" className="transition hover:text-white">Panduan mencetak</a><a href="#faq" className="transition hover:text-white">Privasi perangkat</a><a href="#beranda" className="inline-flex items-center gap-1 transition hover:text-white">Kembali ke atas <ArrowUpRight size={12} /></a></nav></div>
        </div>
        <div className="flex flex-col justify-between gap-3 pt-7 text-[10px] text-white/45 sm:flex-row"><p>© 2026 RuangTumbuh. Dibuat untuk proses, bukan sekadar hasil.</p><p>Bahasa Indonesia · A4 · Ramah reduced-motion</p></div>
      </div>
    </footer>
  </main>;
}
