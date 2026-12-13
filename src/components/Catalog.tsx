"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, ArrowUpDown, BookOpen, Check, ChevronRight, FileText, Hash, Layers3, Minus, PenLine, Plus, Search, Shapes, SlidersHorizontal, Sparkles, WholeWord, X, type LucideIcon } from "lucide-react";
import { CATALOG, CATEGORY_LABELS, formatRupiah, type CatalogItem } from "@/lib/catalog";
import { DEFAULT_CONFIG, THEMES, TOPICS, generateWorksheet, type ThemeId, type TopicId, type WorksheetConfig } from "@/lib/worksheet";
import { WorksheetSheet } from "./WorksheetSheet";
import { Reveal } from "./Reveal";

const ICONS: Record<TopicId, LucideIcon> = { berhitung: Hash, penjumlahan: Plus, pengurangan: Minus, bilangan: ArrowUpDown, "suku-kata": WholeWord, menulis: PenLine, pola: Shapes };
const AGE_FILTERS = [{ label: "Semua usia", value: "semua" }, { label: "4–6 tahun", value: "4-6" }, { label: "5–7 tahun", value: "5-7" }, { label: "7–9 tahun", value: "7-9" }];

function templateFor(item: CatalogItem): WorksheetConfig {
  const themeKeys = Object.keys(THEMES) as ThemeId[];
  const seed = [...item.slug].reduce((total, character) => (total * 31 + character.charCodeAt(0)) % 900000, 1709);
  return { ...DEFAULT_CONFIG, title: TOPICS[item.topic].name, topic: item.topic, difficulty: item.level, theme: themeKeys[seed % themeKeys.length] ?? "laut", seed, questionCount: 8, includeAnswerKey: true };
}

function CoverArt({ item }: { item: CatalogItem }) {
  const Icon = ICONS[item.topic];
  if (item.cover) return <div className="relative h-52 overflow-hidden"><img src={item.cover} alt={item.title} className="h-full w-full object-cover" /><span className="absolute left-5 top-5 rounded-full border bg-white/85 px-2.5 py-1 text-[10px] font-bold" style={{ borderColor: `${item.accent}22`, color: item.accent }}>{item.ages}</span></div>;
  return <div className="relative h-52 overflow-hidden p-5" style={{ backgroundColor: item.soft }}>
    <div className="absolute -right-10 -top-14 h-40 w-40 rounded-full border-[26px] opacity-30" style={{ borderColor: item.accent }} />
    <div className="absolute bottom-4 left-5 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.13em]" style={{ color: item.accent }}><BookOpen size={13} /> {item.category}</div>
    <motion.div whileHover={{ rotate: 0, y: -4 }} className="absolute right-8 top-7 h-32 w-28 rotate-6 rounded-lg border bg-white/60" style={{ borderColor: `${item.accent}33` }} />
    <motion.div whileHover={{ rotate: 0, y: -6 }} className="absolute right-14 top-5 h-32 w-28 -rotate-3 rounded-lg bg-white p-3 shadow-[0_12px_30px_rgba(15,45,82,0.12)]">
      <div className="flex items-center justify-between"><span className="h-2 w-12 rounded-full" style={{ backgroundColor: item.accent }} /><Icon size={14} style={{ color: item.accent }} /></div>
      <div className="mt-4 space-y-2">{[0.85, 0.62, 0.78, 0.45].map((width, index) => <div key={index} className="flex items-center gap-2"><span className="grid h-4 w-4 place-items-center rounded-full text-[7px] font-bold text-white" style={{ backgroundColor: item.accent }}>{index + 1}</span><span className="h-1.5 rounded-full bg-[#d4e3f0]" style={{ width: `${width * 52}px` }} /></div>)}</div>
      <div className="mt-3 flex gap-1">{[0, 1, 2].map((number) => <span key={number} className="h-4 w-4 rounded" style={{ backgroundColor: number === 1 ? item.soft : item.accent, opacity: number === 2 ? 0.45 : 1 }} />)}</div>
    </motion.div>
    <span className="absolute left-5 top-5 rounded-full border bg-white/80 px-2.5 py-1 text-[10px] font-bold" style={{ borderColor: `${item.accent}22`, color: item.accent }}>{item.ages}</span>
  </div>;
}

export function Catalog() {
  const [category, setCategory] = useState<(typeof CATEGORY_LABELS)[number]>("Semua");
  const [age, setAge] = useState("semua");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("rekomendasi");
  const [selected, setSelected] = useState<CatalogItem | null>(null);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase("id-ID");
    const result = CATALOG.filter((item) => {
      const categoryMatch = category === "Semua" || item.category === category;
      const ageMatch = age === "semua" || (age === "4-6" ? item.minAge <= 6 && item.maxAge >= 4 : age === "5-7" ? item.minAge <= 7 && item.maxAge >= 5 : item.minAge <= 9 && item.maxAge >= 7);
      const searchMatch = !normalized || `${item.title} ${item.summary} ${item.skills.join(" ")} ${item.category}`.toLocaleLowerCase("id-ID").includes(normalized);
      return categoryMatch && ageMatch && searchMatch;
    });
    if (sort === "harga") return [...result].sort((a, b) => a.price - b.price);
    if (sort === "halaman") return [...result].sort((a, b) => b.pages - a.pages);
    if (sort === "usia") return [...result].sort((a, b) => a.minAge - b.minAge || a.maxAge - b.maxAge);
    return result;
  }, [age, category, query, sort]);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", close); };
  }, [selected]);

  const useTemplate = (item: CatalogItem) => {
    window.dispatchEvent(new CustomEvent("ruangtumbuh:use-template", { detail: templateFor(item) }));
    setSelected(null);
    window.setTimeout(() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
  };

  const resetFilters = () => { setCategory("Semua"); setAge("semua"); setQuery(""); setSort("rekomendasi"); };
  const selectedWorksheet = selected ? generateWorksheet({ ...templateFor(selected), questionCount: 6 }) : null;

  return <section id="paket" className="relative bg-[#f4faff] py-20 sm:py-28">
    <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
      <Reveal className="grid gap-7 lg:grid-cols-[1fr_0.65fr] lg:items-end">
        <div><p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#0093dd]"><Sparkles size={14} /> Katalog pilihan editor</p><h2 className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.04em] text-[#0f2d52] sm:text-5xl lg:text-6xl">Bukan sekadar halaman.<br /><em className="font-normal text-[#e63946]">Sebuah perjalanan belajar.</em></h2></div>
        <p className="max-w-xl text-sm leading-7 text-[#486584] lg:justify-self-end">Setiap paket disusun bertahap dari konsep konkret menuju latihan mandiri. Lihat isi dan tujuan belajarnya, lalu coba contoh yang dapat Anda ubah di Studio.</p>
      </Reveal>

      <Reveal delay={0.1} className="mt-10 rounded-2xl border border-[#cfe3f5] bg-white p-3 shadow-[0_8px_30px_rgba(0,147,221,0.06)]">
        <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
          <label className="relative min-w-0 flex-1"><Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#6482a3]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari keterampilan, misalnya “pengurangan”…" className="h-12 w-full rounded-xl bg-[#f0f7ff] pl-11 pr-4 text-sm text-[#0f2d52] outline-none transition focus:ring-2 focus:ring-[#0093dd]/30" /></label>
          <div className="flex gap-2 overflow-x-auto pb-1 xl:pb-0">{CATEGORY_LABELS.map((label) => <button key={label} onClick={() => setCategory(label)} className={`h-11 shrink-0 rounded-xl px-4 text-xs font-bold transition ${category === label ? "bg-[#0093dd] text-white" : "bg-[#f0f7ff] text-[#3b5978] hover:bg-[#e1f0ff]"}`}>{label}</button>)}</div>
          <div className="flex gap-2"><label className="relative"><span className="sr-only">Filter usia</span><select value={age} onChange={(event) => setAge(event.target.value)} className="h-11 appearance-none rounded-xl border border-[#d6e7f7] bg-white pl-9 pr-8 text-xs font-bold text-[#2b4d73] outline-none"><option value="semua">Semua usia</option>{AGE_FILTERS.slice(1).map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select><SlidersHorizontal size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#6482a3]" /></label><label><span className="sr-only">Urutkan paket</span><select value={sort} onChange={(event) => setSort(event.target.value)} className="h-11 rounded-xl border border-[#d6e7f7] bg-white px-3 text-xs font-bold text-[#2b4d73] outline-none"><option value="rekomendasi">Rekomendasi</option><option value="harga">Harga terendah</option><option value="halaman">Halaman terbanyak</option><option value="usia">Usia termuda</option></select></label></div>
        </div>
      </Reveal>

      <div className="mb-5 mt-7 flex items-center justify-between text-xs text-[#597799]"><span><strong className="text-[#0f2d52]">{filtered.length}</strong> paket ditemukan</span><span>Contoh worksheet gratis · paket lengkap berlisensi</span></div>
      <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((item, index) => <motion.article layout key={item.slug} initial={{ opacity: 0, y: 30, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.4, delay: index * 0.045 }} className="group flex overflow-hidden rounded-[20px] border border-[#d7e7f5] bg-white transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_rgba(0,147,221,0.12)] sm:flex-col">
            <div className="hidden w-full sm:block"><CoverArt item={item} /></div>
            <div className="flex min-w-0 flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-2"><span className="text-[10px] font-bold uppercase tracking-[0.12em]" style={{ color: item.accent }}>{item.ages} · {item.pages} halaman</span>{item.badge && <span className="rounded-full bg-[#fff5cc] px-2.5 py-1 text-[9px] font-bold text-[#8f5c00]">{item.badge}</span>}</div>
              <h3 className="mt-3 font-display text-[25px] leading-[1.05] tracking-[-0.025em] text-[#0f2d52]">{item.title}</h3>
              <p className="mt-3 flex-1 text-xs leading-5 text-[#526f8e]">{item.summary}</p>
              <div className="mt-4 flex items-center gap-3 border-t border-[#e8f2fb] pt-4 text-[10px] font-semibold text-[#6482a3]"><span className="flex items-center gap-1"><FileText size={12} /> {item.pages} hal.</span><span className="flex items-center gap-1"><Layers3 size={12} /> {item.activities} aktivitas</span></div>
              <div className="mt-5 flex items-end justify-between gap-3"><div><span className="block text-[9px] uppercase tracking-wider text-[#7e99b8]">Harga paket</span><span className="text-sm font-black text-[#0f2d52]">{formatRupiah(item.price)}</span></div><button onClick={() => setSelected(item)} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-[#e6f4ff] px-4 text-xs font-bold text-[#0077b6] transition group-hover:bg-[#0093dd] group-hover:text-white">Lihat isi <ChevronRight size={14} /></button></div>
            </div>
          </motion.article>)}
        </AnimatePresence>
      </motion.div>
      {filtered.length === 0 && <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-dashed border-[#a6ccef] bg-[#ebf6ff] py-16 text-center"><Search className="mx-auto text-[#0093dd]" /><h3 className="mt-4 font-display text-3xl text-[#0f2d52]">Belum ada paket yang cocok</h3><p className="mt-2 text-sm text-[#4f6d8c]">Coba kata kunci lain atau tampilkan kembali semua usia dan kategori.</p><button onClick={resetFilters} className="mt-6 rounded-full bg-[#0093dd] px-6 py-3 text-xs font-bold text-white">Atur ulang filter</button></motion.div>}
    </div>

    <AnimatePresence>
      {selected && selectedWorksheet && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[85] grid place-items-center overflow-y-auto bg-[#0a1f3d]/70 p-3 backdrop-blur-sm sm:p-6" role="dialog" aria-modal="true" aria-label={`Detail ${selected.title}`}>
        <button className="absolute inset-0 h-full w-full cursor-default" onClick={() => setSelected(null)} aria-label="Tutup detail" />
        <motion.div initial={{ opacity: 0, y: 35, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.98 }} transition={{ type: "spring", stiffness: 330, damping: 30 }} className="relative my-auto grid w-full max-w-5xl overflow-hidden rounded-[26px] bg-[#f7fbff] shadow-2xl lg:grid-cols-[0.8fr_1.2fr]">
          <button onClick={() => setSelected(null)} className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white text-[#0f2d52] shadow-md transition hover:rotate-90"><X size={18} /></button>
          <div className="hidden items-center justify-center overflow-hidden p-10 lg:flex" style={{ backgroundColor: selected.soft }}><motion.div initial={{ rotate: -5, y: 20 }} animate={{ rotate: -2, y: 0 }} className="w-full max-w-[330px] bg-white shadow-[0_25px_60px_rgba(15,45,82,0.2)]"><WorksheetSheet worksheet={selectedWorksheet} className="block h-auto w-full" /></motion.div></div>
          <div className="max-h-[90svh] overflow-y-auto p-6 sm:p-9 lg:p-10">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: selected.accent }}>{selected.category} · {selected.ages}</span>
            <h3 className="mt-3 pr-8 font-display text-4xl leading-none tracking-[-0.035em] text-[#0f2d52] sm:text-5xl">{selected.title}</h3>
            <p className="mt-5 text-sm leading-7 text-[#486584]">{selected.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">{selected.skills.map((skill) => <span key={skill} className="rounded-full bg-[#e3f2ff] px-3 py-1.5 text-[10px] font-bold text-[#006699]">{skill}</span>)}</div>
            <div className="mt-7 grid gap-6 border-t border-[#d8e8f6] pt-6 sm:grid-cols-2"><div><h4 className="text-xs font-black uppercase tracking-wider text-[#0f2d52]">Di dalam paket</h4><ul className="mt-3 space-y-2.5">{selected.includes.map((include) => <li key={include} className="flex gap-2 text-xs leading-5 text-[#486584]"><Check size={14} className="mt-0.5 shrink-0" style={{ color: selected.accent }} />{include}</li>)}</ul></div><div className="rounded-2xl p-4" style={{ backgroundColor: selected.soft }}><h4 className="text-xs font-black uppercase tracking-wider" style={{ color: selected.accent }}>Bonus pendamping</h4><p className="mt-3 text-xs leading-5 text-[#3b5978]">{selected.bonus}</p><p className="mt-4 text-[10px] leading-4 text-[#6482a3]">Format paket lengkap: PDF resolusi tinggi, kunci, dan panduan pendamping.</p></div></div>
            <div className="mt-7 flex flex-col gap-4 rounded-2xl bg-[#0f2d52] p-5 text-white sm:flex-row sm:items-center sm:justify-between"><div><span className="block text-[10px] uppercase tracking-wider text-white/65">Lisensi paket lengkap</span><span className="mt-1 block text-2xl font-black">{formatRupiah(selected.price)}</span></div>{selected.buyUrl ? <a href={selected.buyUrl} target="_blank" rel="noreferrer" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#ffd52e] px-5 text-xs font-black text-[#0f2d52] transition hover:bg-white">Beli Sekarang <ArrowRight size={15} /></a> : <button onClick={() => useTemplate(selected)} className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[#ffd52e] px-5 text-xs font-black text-[#0f2d52] transition hover:bg-white">Coba contoh di Studio <ArrowRight size={15} /></button>}</div>
            <p className="mt-3 text-[10px] leading-4 text-[#6c87a3]">Tombol di atas membuka satu lembar contoh gratis yang dapat disesuaikan, bukan mengunduh paket lengkap {selected.pages} halaman.</p>
          </div>
        </motion.div>
      </motion.div>}
    </AnimatePresence>
  </section>;
}
