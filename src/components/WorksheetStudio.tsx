"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowDownToLine, ArrowRight, ArrowUpDown, BookOpenText, Check, ChevronRight,
  Cloud, Dices, FolderOpen, Hash, KeyRound, Layers3, LoaderCircle, Minus,
  Palette, PenLine, Plus, Printer, RotateCcw, Save, Settings2, Shapes,
  Share2, Sparkles, Trash2, UserRound, WholeWord, X, type LucideIcon,
} from "lucide-react";
import { WorksheetSheet } from "./WorksheetSheet";
import {
  DEFAULT_CONFIG, THEMES, TOPICS, generateWorksheet, isWorksheetConfig,
  type Difficulty, type ThemeId, type TopicId, type WorksheetConfig,
} from "@/lib/worksheet";

const CONFIG_KEY = "ruangtumbuh.config.v1";
const OWNER_KEY = "ruangtumbuh.owner.v1";
const COLLECTION_KEY = "ruangtumbuh.collection.v1";

const TOPIC_ICONS: Record<TopicId, LucideIcon> = {
  berhitung: Hash,
  penjumlahan: Plus,
  pengurangan: Minus,
  bilangan: ArrowUpDown,
  "suku-kata": WholeWord,
  menulis: PenLine,
  pola: Shapes,
};

const DIFFICULTY_COPY: Record<Difficulty, string> = {
  mudah: "Rentang 1–5, bantuan visual lebih banyak.",
  sedang: "Rentang sampai 10 dan variasi pola.",
  tantangan: "Sampai 20, bagian hilang & hitung mundur.",
};

type SavedItem = {
  id: string;
  title: string;
  config: WorksheetConfig;
  createdAt?: string;
  updatedAt?: string;
  storage?: "local" | "server";
};

type ControlTab = "aktivitas" | "identitas" | "tampilan";
type Toast = { message: string; kind: "success" | "info" | "error" } | null;

function encodeConfig(config: WorksheetConfig) {
  const bytes = new TextEncoder().encode(JSON.stringify(config));
  let binary = "";
  bytes.forEach((byte) => { binary += String.fromCharCode(byte); });
  return btoa(binary).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function decodeConfig(value: string) {
  try {
    const normalized = value.replaceAll("-", "+").replaceAll("_", "/");
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (character) => character.charCodeAt(0));
    const parsed: unknown = JSON.parse(new TextDecoder().decode(bytes));
    return isWorksheetConfig(parsed) ? parsed : null;
  } catch {
    return null;
  }
}

function getLocalCollection(): SavedItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(COLLECTION_KEY) ?? "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is SavedItem => Boolean(item && typeof item === "object" && "config" in item && isWorksheetConfig(item.config) && "id" in item && typeof item.id === "string"));
  } catch {
    return [];
  }
}

function Field({ label, value, onChange, placeholder, maxLength }: { label: string; value: string; onChange: (value: string) => void; placeholder: string; maxLength: number }) {
  return <label className="block">
    <span className="mb-2 block text-[11px] font-bold uppercase tracking-[0.13em] text-[#486584]">{label}</span>
    <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} maxLength={maxLength} className="h-12 w-full rounded-xl border border-[#cfe2f3] bg-white px-4 text-sm font-medium text-[#0f2d52] outline-none transition focus:border-[#0093dd] focus:ring-4 focus:ring-[#0093dd]/10" />
  </label>;
}

function Toggle({ checked, onChange, label, description }: { checked: boolean; onChange: (checked: boolean) => void; label: string; description: string }) {
  return <button type="button" role="switch" aria-checked={checked} onClick={() => onChange(!checked)} className="flex w-full items-center justify-between gap-4 rounded-xl border border-[#cfe2f3] bg-white p-4 text-left transition hover:border-[#7fbbe3]">
    <span><span className="block text-sm font-bold text-[#0f2d52]">{label}</span><span className="mt-1 block text-xs leading-5 text-[#547190]">{description}</span></span>
    <span className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${checked ? "bg-[#0093dd]" : "bg-[#b6d2ea]"}`}><motion.span animate={{ x: checked ? 22 : 3 }} transition={{ type: "spring", stiffness: 450, damping: 30 }} className="absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm" /></span>
  </button>;
}

export function WorksheetStudio() {
  const [config, setConfig] = useState<WorksheetConfig>(DEFAULT_CONFIG);
  const [controlTab, setControlTab] = useState<ControlTab>("aktivitas");
  const [previewPage, setPreviewPage] = useState<"child" | "answer">("child");
  const [ownerId, setOwnerId] = useState("");
  const [collection, setCollection] = useState<SavedItem[]>([]);
  const [collectionOpen, setCollectionOpen] = useState(false);
  const [loadingCollection, setLoadingCollection] = useState(true);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<Toast>(null);
  const childExportRef = useRef<SVGSVGElement>(null);
  const answerExportRef = useRef<SVGSVGElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const worksheet = useMemo(() => generateWorksheet(config), [config]);

  const notify = useCallback((message: string, kind: NonNullable<Toast>["kind"] = "success") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, kind });
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const loadCollection = useCallback(async (id: string) => {
    setLoadingCollection(true);
    try {
      const response = await fetch("/api/worksheets", { headers: { "x-ruangtumbuh-id": id } });
      if (!response.ok) throw new Error("Server tidak tersedia");
      const data = await response.json() as { items: SavedItem[] };
      setCollection([...data.items.map((item) => ({ ...item, storage: "server" as const })), ...getLocalCollection()]);
    } catch {
      setCollection(getLocalCollection());
    } finally {
      setLoadingCollection(false);
    }
  }, []);

  const applyTemplate = useCallback((next: WorksheetConfig) => {
    setConfig(next);
    setActiveId(null);
    setPreviewPage("child");
    setHydrated(true);
  }, []);

  useEffect(() => {
    let id = localStorage.getItem(OWNER_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(OWNER_KEY, id);
    }
    setOwnerId(id);
    const shared = new URLSearchParams(window.location.search).get("lembar");
    const sharedConfig = shared ? decodeConfig(shared) : null;
    if (sharedConfig) {
      applyTemplate(sharedConfig);
      window.setTimeout(() => document.getElementById("studio")?.scrollIntoView({ behavior: "smooth" }), 250);
    } else {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(CONFIG_KEY) ?? "null");
        if (isWorksheetConfig(saved)) setConfig(saved);
      } catch { /* Gunakan konfigurasi awal bila penyimpanan tidak valid. */ }
    }
    setHydrated(true);
    void loadCollection(id);
    const handleTemplate = (event: Event) => {
      const detail = (event as CustomEvent<WorksheetConfig>).detail;
      if (isWorksheetConfig(detail)) applyTemplate(detail);
    };
    window.addEventListener("ruangtumbuh:use-template", handleTemplate);
    return () => {
      window.removeEventListener("ruangtumbuh:use-template", handleTemplate);
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, [applyTemplate, loadCollection]);

  useEffect(() => {
    if (hydrated) localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  }, [config, hydrated]);

  const patch = <K extends keyof WorksheetConfig>(key: K, value: WorksheetConfig[K]) => {
    setConfig((current) => ({ ...current, [key]: value }));
    if (key === "includeAnswerKey" && value === false) setPreviewPage("child");
  };

  const selectTopic = (topic: TopicId) => {
    setConfig((current) => ({
      ...current,
      topic,
      title: current.title === TOPICS[current.topic].name || !current.title.trim() ? TOPICS[topic].name : current.title,
    }));
  };

  const randomize = () => {
    const values = new Uint32Array(1);
    crypto.getRandomValues(values);
    patch("seed", (values[0] ?? Date.now()) % 1000000);
    notify("Variasi soal baru dibuat. Kunci ikut diperbarui.", "info");
  };

  const exportPdf = async () => {
    if (!childExportRef.current || !answerExportRef.current || exporting) return;
    setExporting(true);
    try {
      const [{ jsPDF }] = await Promise.all([import("jspdf"), import("svg2pdf.js")]);
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4", compress: true });
      pdf.setProperties({ title: worksheet.title, subject: worksheet.skill, creator: "RuangTumbuh Worksheet Studio" });
      await pdf.svg(childExportRef.current, { x: 0, y: 0, width: 210, height: 297 });
      if (config.includeAnswerKey) {
        pdf.addPage("a4", "portrait");
        await pdf.svg(answerExportRef.current, { x: 0, y: 0, width: 210, height: 297 });
      }
      const filename = `${worksheet.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "worksheet"}-${config.seed}.pdf`;
      pdf.save(filename);
      notify(`PDF ${config.includeAnswerKey ? "2 halaman" : "1 halaman"} berhasil diunduh.`);
    } catch (error) {
      console.error(error);
      notify("PDF belum dapat dibuat. Gunakan tombol Cetak lalu pilih Simpan sebagai PDF.", "error");
    } finally {
      setExporting(false);
    }
  };

  const shareWorksheet = async () => {
    const url = `${window.location.origin}${window.location.pathname}?lembar=${encodeConfig(config)}#studio`;
    window.history.replaceState(null, "", url);
    try {
      await navigator.clipboard.writeText(url);
      notify("Tautan lembar disalin. Pengaturan dan variasinya ikut tersimpan.");
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = url;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      notify("Tautan lembar disalin melalui mode kompatibilitas.");
    }
  };

  const saveWorksheet = async () => {
    if (saving) return;
    setSaving(true);
    const now = new Date().toISOString();
    try {
      if (!ownerId) throw new Error("Identitas perangkat belum siap");
      const response = await fetch("/api/worksheets", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-ruangtumbuh-id": ownerId },
        body: JSON.stringify({ config, id: activeId?.startsWith("local-") ? undefined : activeId }),
      });
      if (!response.ok) throw new Error("Penyimpanan server tidak tersedia");
      const data = await response.json() as { item: SavedItem };
      const item = { ...data.item, storage: "server" as const };
      if (activeId?.startsWith("local-")) {
        localStorage.setItem(COLLECTION_KEY, JSON.stringify(getLocalCollection().filter((saved) => saved.id !== activeId)));
      }
      setCollection((current) => [item, ...current.filter((saved) => saved.id !== item.id && saved.id !== activeId)]);
      setActiveId(item.id);
      notify(activeId ? "Perubahan tersimpan di Koleksi Saya." : "Lembar tersimpan di Koleksi Saya.");
    } catch {
      const localItem: SavedItem = { id: `local-${crypto.randomUUID()}`, title: worksheet.title, config, createdAt: now, updatedAt: now, storage: "local" };
      const locals = [localItem, ...getLocalCollection().filter((item) => item.id !== activeId)];
      localStorage.setItem(COLLECTION_KEY, JSON.stringify(locals));
      setCollection((current) => [localItem, ...current.filter((item) => item.id !== activeId)]);
      setActiveId(localItem.id);
      notify("Server belum tersedia; salinan disimpan di perangkat ini.", "info");
    } finally {
      setSaving(false);
    }
  };

  const deleteWorksheet = async (item: SavedItem) => {
    if (deletingId) return;
    setDeletingId(item.id);
    try {
      if (item.storage !== "local") {
        const response = await fetch(`/api/worksheets/${item.id}`, { method: "DELETE", headers: { "x-ruangtumbuh-id": ownerId } });
        if (!response.ok) throw new Error("Gagal menghapus");
      } else {
        localStorage.setItem(COLLECTION_KEY, JSON.stringify(getLocalCollection().filter((saved) => saved.id !== item.id)));
      }
      setCollection((current) => current.filter((saved) => saved.id !== item.id));
      if (activeId === item.id) setActiveId(null);
      notify("Lembar dihapus dari koleksi.", "info");
    } catch {
      notify("Lembar belum dapat dihapus. Coba lagi saat koneksi pulih.", "error");
    } finally {
      setDeletingId(null);
    }
  };

  const openSaved = (item: SavedItem) => {
    applyTemplate(item.config);
    setActiveId(item.id);
    setCollectionOpen(false);
    notify(`“${item.title}” dibuka kembali.`, "info");
  };

  const reset = () => {
    setConfig({ ...DEFAULT_CONFIG, seed: Math.floor(Math.random() * 1000000) });
    setActiveId(null);
    setPreviewPage("child");
    setControlTab("aktivitas");
    notify("Studio dikembalikan ke lembar awal.", "info");
  };

  return <section id="studio" className="relative overflow-hidden bg-[#0f2d52] py-20 text-white sm:py-28">
    <div className="pointer-events-none absolute -left-32 top-24 h-96 w-96 rounded-full bg-[#ffd52e]/10 blur-3xl" />
    <div className="pointer-events-none absolute -right-40 bottom-20 h-[32rem] w-[32rem] rounded-full bg-[#e63946]/10 blur-3xl" />
    <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
      <div className="mb-10 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffd52e]"><Sparkles size={13} /> Worksheet studio · gratis</div>
          <h2 className="font-display text-4xl leading-[1.03] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Dari tujuan belajar,<br /><em className="font-normal text-[#ffd52e]">jadi lembar siap cetak.</em></h2>
          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/65 sm:text-base">Atur kebutuhan anak, buat variasi yang konsisten, lalu unduh PDF vektor A4 lengkap dengan kunci. Tidak perlu akun dan tidak ada hasil contoh yang palsu.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button onClick={() => setCollectionOpen(true)} className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 text-sm font-bold transition hover:bg-white/10"><FolderOpen size={17} /> Koleksi Saya <span className="rounded-full bg-[#ffd52e] px-2 py-0.5 text-xs text-[#0f2d52]">{collection.length}</span></button>
          <button onClick={reset} title="Atur ulang studio" className="grid h-12 w-12 place-items-center rounded-full border border-white/20 transition hover:bg-white/10"><RotateCcw size={17} /></button>
        </div>
      </div>

      <div className="grid overflow-hidden rounded-[28px] bg-[#edf5fc] text-[#0f2d52] shadow-2xl lg:grid-cols-[390px_minmax(0,1fr)]">
        <aside className="border-b border-[#cfe2f3] bg-[#f7fbff] lg:border-b-0 lg:border-r">
          <div className="grid grid-cols-3 border-b border-[#d6e7f7] p-2">
            {([{ id: "aktivitas", label: "Aktivitas", icon: Layers3 }, { id: "identitas", label: "Identitas", icon: UserRound }, { id: "tampilan", label: "Tampilan", icon: Palette }] as const).map((tab) => <button key={tab.id} onClick={() => setControlTab(tab.id)} className={`relative flex h-14 items-center justify-center gap-2 rounded-xl text-xs font-bold transition ${controlTab === tab.id ? "text-white" : "text-[#4f6d8c] hover:bg-[#e6f2fc]"}`}>
              {controlTab === tab.id && <motion.span layoutId="control-tab" className="absolute inset-0 rounded-xl bg-[#0093dd]" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
              <tab.icon size={15} className="relative" /><span className="relative">{tab.label}</span>
            </button>)}
          </div>
          <div className="min-h-[530px] p-5 sm:p-6">
            <AnimatePresence mode="wait" initial={false}>
              {controlTab === "aktivitas" && <motion.div key="aktivitas" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.18 }}>
                <div className="mb-3 flex items-center justify-between"><p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#486584]">Jenis aktivitas</p><span className="text-[11px] text-[#6482a3]">7 pilihan</span></div>
                <div className="grid grid-cols-2 gap-2">
                  {(Object.keys(TOPICS) as TopicId[]).map((topic) => {
                    const Icon = TOPIC_ICONS[topic];
                    const active = config.topic === topic;
                    return <button key={topic} onClick={() => selectTopic(topic)} className={`flex min-h-[72px] items-center gap-3 rounded-xl border p-3 text-left transition ${active ? "border-[#0093dd] bg-[#e6f4ff] shadow-sm" : "border-[#d6e7f7] bg-white hover:border-[#7fbbe3]"}`}>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${active ? "bg-[#0093dd] text-white" : "bg-[#edf5fc] text-[#486584]"}`}><Icon size={17} /></span>
                      <span className="text-xs font-bold leading-4">{TOPICS[topic].short}</span>
                      {active && <Check size={13} className="ml-auto shrink-0 text-[#0093dd]" />}
                    </button>;
                  })}
                </div>
                <p className="mt-3 min-h-10 text-xs leading-5 text-[#547190]">{TOPICS[config.topic].description}</p>
                <div className="mt-5"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#486584]">Tingkat tantangan</p><div className="grid grid-cols-3 rounded-xl bg-[#e3f0fb] p-1">{(["mudah", "sedang", "tantangan"] as Difficulty[]).map((level) => <button key={level} onClick={() => patch("difficulty", level)} className={`h-9 rounded-lg text-xs font-bold capitalize transition ${config.difficulty === level ? "bg-white text-[#0f2d52] shadow-sm" : "text-[#4f6d8c]"}`}>{level}</button>)}</div><p className="mt-2 text-[11px] leading-4 text-[#6482a3]">{DIFFICULTY_COPY[config.difficulty]}</p></div>
                <div className="mt-5"><p className="mb-2 text-[11px] font-bold uppercase tracking-[0.14em] text-[#486584]">Jumlah aktivitas</p><div className="grid grid-cols-4 gap-2">{([6, 8, 10, 12] as const).map((count) => <button key={count} onClick={() => patch("questionCount", count)} className={`h-10 rounded-xl border text-sm font-bold transition ${config.questionCount === count ? "border-[#0093dd] bg-[#0093dd] text-white" : "border-[#d6e7f7] bg-white hover:border-[#69aee0]"}`}>{count}</button>)}</div></div>
                <button onClick={randomize} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-dashed border-[#69aee0] bg-[#ebf6ff] text-sm font-bold text-[#0077b6] transition hover:bg-[#d9eeff]"><Dices size={17} /> Acak variasi soal <span className="text-[10px] font-medium text-[#5c7a99]">#{config.seed}</span></button>
              </motion.div>}
              {controlTab === "identitas" && <motion.div key="identitas" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.18 }} className="space-y-5">
                <div><p className="text-sm font-bold">Personalisasi lembar</p><p className="mt-1 text-xs leading-5 text-[#547190]">Semua isian langsung muncul pada pratinjau dan hasil PDF.</p></div>
                <Field label="Judul worksheet" value={config.title} onChange={(value) => patch("title", value)} placeholder="Contoh: Misi Angka Pagi Ini" maxLength={70} />
                <div className="grid grid-cols-2 gap-3"><Field label="Nama anak" value={config.childName} onChange={(value) => patch("childName", value)} placeholder="Kosongkan bila perlu" maxLength={50} /><Field label="Kelas" value={config.className} onChange={(value) => patch("className", value)} placeholder="TK B / 1A" maxLength={30} /></div>
                <Field label="Nama sekolah / merek" value={config.brand} onChange={(value) => patch("brand", value)} placeholder="RUANGTUMBUH" maxLength={32} />
                <div className="rounded-xl bg-[#e6f4ff] p-4"><div className="flex gap-3"><BookOpenText size={18} className="mt-0.5 shrink-0 text-[#0093dd]" /><div><p className="text-xs font-bold">Siap untuk kelas atau produk digital</p><p className="mt-1 text-xs leading-5 text-[#4f6d8c]">Kosongkan nama untuk mencetak satu master bagi banyak anak. Nama merek dapat diganti untuk kebutuhan komunitas atau produk Anda.</p></div></div></div>
              </motion.div>}
              {controlTab === "tampilan" && <motion.div key="tampilan" initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.18 }} className="space-y-6">
                <div><p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#486584]">Tema visual</p><div className="grid grid-cols-2 gap-2">{(Object.keys(THEMES) as ThemeId[]).map((theme) => <button key={theme} onClick={() => patch("theme", theme)} className={`flex items-center gap-3 rounded-xl border p-3 text-left text-xs font-bold transition ${config.theme === theme ? "border-[#0093dd] bg-white shadow-sm" : "border-[#d6e7f7] bg-white/60"}`}><span className="h-7 w-7 rounded-full border-4" style={{ backgroundColor: THEMES[theme].accent, borderColor: THEMES[theme].pale }} />{THEMES[theme].name}{config.theme === theme && <Check size={14} className="ml-auto text-[#0093dd]" />}</button>)}</div></div>
                <div><p className="mb-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#486584]">Penggunaan tinta</p><div className="grid grid-cols-2 gap-2"><button onClick={() => patch("colorMode", "warna")} className={`h-11 rounded-xl border text-xs font-bold ${config.colorMode === "warna" ? "border-[#0093dd] bg-[#e6f4ff] text-[#0077b6]" : "border-[#d6e7f7] bg-white"}`}>Penuh warna</button><button onClick={() => patch("colorMode", "mono")} className={`h-11 rounded-xl border text-xs font-bold ${config.colorMode === "mono" ? "border-[#0093dd] bg-[#e6f4ff] text-[#0077b6]" : "border-[#d6e7f7] bg-white"}`}>Hemat tinta B/W</button></div></div>
                <Toggle checked={config.includeAnswerKey} onChange={(value) => patch("includeAnswerKey", value)} label="Sertakan kunci jawaban" description="Menambahkan halaman kedua pada PDF dan hasil cetak." />
                <div className="rounded-xl border border-[#d6e7f7] bg-white p-4"><p className="flex items-center gap-2 text-xs font-bold"><Settings2 size={15} /> Spesifikasi dokumen</p><dl className="mt-3 space-y-2 text-xs text-[#547190]"><div className="flex justify-between"><dt>Ukuran kertas</dt><dd className="font-bold text-[#0f2d52]">A4 · 210 × 297 mm</dd></div><div className="flex justify-between"><dt>Orientasi</dt><dd className="font-bold text-[#0f2d52]">Potret</dd></div><div className="flex justify-between"><dt>Format</dt><dd className="font-bold text-[#0f2d52]">PDF vektor + cetak</dd></div><div className="flex justify-between"><dt>Total halaman</dt><dd className="font-bold text-[#0f2d52]">{config.includeAnswerKey ? 2 : 1}</dd></div></dl></div>
              </motion.div>}
            </AnimatePresence>
          </div>
          <div className="border-t border-[#d6e7f7] p-4 text-center text-[11px] text-[#6482a3]">Pengaturan terakhir tersimpan otomatis di perangkat ini.</div>
        </aside>

        <div className="min-w-0 bg-[#dce9f5]">
          <div className="flex flex-col gap-3 border-b border-[#c9def0] bg-[#f2f8fd] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex rounded-xl bg-[#dfeefb] p-1"><button onClick={() => setPreviewPage("child")} className={`flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-bold transition ${previewPage === "child" ? "bg-white shadow-sm" : "text-[#547190]"}`}><BookOpenText size={14} /> Lembar anak</button><button onClick={() => { patch("includeAnswerKey", true); setPreviewPage("answer"); }} className={`flex h-9 items-center gap-2 rounded-lg px-3 text-xs font-bold transition ${previewPage === "answer" ? "bg-white shadow-sm" : "text-[#547190]"}`}><KeyRound size={14} /> Kunci</button></div>
            <div className="flex items-center gap-2 text-[11px] font-bold text-[#4f6d8c]"><span className="rounded-md border border-[#c9def0] bg-white px-2 py-1">A4</span><span>{worksheet.questions.length} aktivitas</span><span className="hidden h-1 w-1 rounded-full bg-[#7e99b8] sm:block" /><span className="hidden sm:block">Varian #{config.seed}</span></div>
          </div>
          <div className="max-h-[760px] overflow-auto p-4 sm:p-7 lg:p-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={previewPage} initial={{ opacity: 0, y: 10, scale: 0.99 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.99 }} transition={{ duration: 0.2 }} className="mx-auto max-w-[680px] overflow-hidden bg-white shadow-[0_18px_50px_rgba(15,45,82,0.16)]">
                <WorksheetSheet worksheet={worksheet} answerMode={previewPage === "answer"} className="block h-auto w-full" />
              </motion.div>
            </AnimatePresence>
            <p className="mt-5 text-center text-[11px] text-[#597799]">Pratinjau diskalakan untuk layar · hasil unduhan tetap A4 penuh</p>
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-[#c9def0] bg-[#f2f8fd] p-4 sm:grid-cols-4">
            <button onClick={exportPdf} disabled={exporting} className="col-span-2 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-[#ffd52e] px-4 text-sm font-black text-[#0f2d52] transition hover:bg-[#ffe055] disabled:cursor-wait disabled:opacity-70 sm:col-span-1">{exporting ? <LoaderCircle size={17} className="animate-spin" /> : <ArrowDownToLine size={17} />}{exporting ? "Membuat PDF…" : "Unduh PDF"}</button>
            <button onClick={() => window.print()} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#c9def0] bg-white px-3 text-xs font-bold transition hover:border-[#69aee0]"><Printer size={16} /> Cetak</button>
            <button onClick={saveWorksheet} disabled={saving} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#c9def0] bg-white px-3 text-xs font-bold transition hover:border-[#69aee0] disabled:opacity-60">{saving ? <LoaderCircle size={16} className="animate-spin" /> : <Save size={16} />}{saving ? "Menyimpan…" : activeId ? "Perbarui" : "Simpan"}</button>
            <button onClick={shareWorksheet} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-[#c9def0] bg-white px-3 text-xs font-bold transition hover:border-[#69aee0]"><Share2 size={16} /> Salin tautan</button>
          </div>
        </div>
      </div>
      <div className="mt-5 flex flex-col justify-between gap-3 text-[11px] text-white/45 sm:flex-row"><span>Generator lokal di peramban · tidak ada data anak yang dikirim saat membuat PDF.</span><span>{TOPICS[config.topic].skill}</span></div>
    </div>

    {hydrated && createPortal(<>
      <div className="print-document" aria-hidden="true">
        <WorksheetSheet ref={childExportRef} worksheet={worksheet} className="print-sheet block h-auto w-full" />
        {config.includeAnswerKey && <WorksheetSheet ref={answerExportRef} worksheet={worksheet} answerMode className="print-sheet block h-auto w-full" />}
      </div>
      {!config.includeAnswerKey && <div className="fixed -left-[10000px] top-0 w-[794px]" aria-hidden="true"><WorksheetSheet ref={answerExportRef} worksheet={worksheet} answerMode /></div>}
    </>, document.body)}

    <AnimatePresence>
      {collectionOpen && <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.button aria-label="Tutup koleksi" onClick={() => setCollectionOpen(false)} className="absolute inset-0 h-full w-full cursor-default bg-[#0a1f3d]/60 backdrop-blur-sm" />
        <motion.aside initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", stiffness: 340, damping: 34 }} className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-[#f7fbff] text-[#0f2d52] shadow-2xl">
          <div className="flex items-center justify-between border-b border-[#d6e7f7] p-6"><div><p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#0093dd]">Ruang penyimpanan</p><h3 className="mt-1 font-display text-3xl">Koleksi Saya</h3></div><button onClick={() => setCollectionOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-[#e6f2fc] transition hover:bg-[#d4e6f7]"><X size={18} /></button></div>
          <div className="flex-1 overflow-y-auto p-5">
            {loadingCollection ? <div className="grid h-52 place-items-center text-sm text-[#5c7a99]"><LoaderCircle className="animate-spin" /></div> : collection.length === 0 ? <div className="mt-16 text-center"><span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#e6f4ff] text-[#0093dd]"><FolderOpen size={26} /></span><h4 className="mt-5 font-display text-2xl">Belum ada lembar tersimpan</h4><p className="mx-auto mt-2 max-w-xs text-sm leading-6 text-[#547190]">Atur worksheet lalu tekan Simpan. Lembar dapat dibuka dan diperbarui kapan saja dari perangkat ini.</p><button onClick={() => setCollectionOpen(false)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#0093dd]">Kembali ke studio <ArrowRight size={15} /></button></div> : <div className="space-y-3">{collection.map((item) => <motion.article layout key={item.id} className={`rounded-2xl border bg-white p-4 ${activeId === item.id ? "border-[#0093dd]" : "border-[#d6e7f7]"}`}>
              <div className="flex items-start gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e6f4ff] text-[#0093dd]">{(() => { const Icon = TOPIC_ICONS[item.config.topic]; return <Icon size={18} />; })()}</span><div className="min-w-0 flex-1"><h4 className="truncate text-sm font-bold">{item.title}</h4><p className="mt-1 text-[11px] capitalize text-[#597799]">{TOPICS[item.config.topic].short} · {item.config.difficulty} · {item.config.questionCount} soal</p><p className="mt-2 flex items-center gap-1.5 text-[10px] text-[#6c87a3]">{item.storage === "local" ? <Save size={11} /> : <Cloud size={11} />}{item.storage === "local" ? "Tersimpan di perangkat" : "Tersimpan di koleksi server"}{item.updatedAt ? ` · ${new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short" }).format(new Date(item.updatedAt))}` : ""}</p></div></div>
              <div className="mt-4 flex gap-2"><button onClick={() => openSaved(item)} className="flex h-9 flex-1 items-center justify-center gap-1 rounded-lg bg-[#e6f4ff] text-xs font-bold text-[#0077b6]">Buka lembar <ChevronRight size={14} /></button><button disabled={deletingId === item.id} onClick={() => deleteWorksheet(item)} aria-label={`Hapus ${item.title}`} className="grid h-9 w-9 place-items-center rounded-lg border border-[#d6e7f7] text-[#e63946] transition hover:bg-[#ffe8ea] disabled:opacity-50">{deletingId === item.id ? <LoaderCircle size={14} className="animate-spin" /> : <Trash2 size={14} />}</button></div>
            </motion.article>)}</div>}
          </div>
          <div className="border-t border-[#d6e7f7] p-5 text-[11px] leading-5 text-[#6482a3]">Koleksi server dikenali melalui ID acak perangkat, bukan akun. Jangan hapus data situs bila ingin tetap mengaksesnya.</div>
        </motion.aside>
      </motion.div>}
    </AnimatePresence>

    <AnimatePresence>
      {toast && <motion.div role="status" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: 0.98 }} className="fixed bottom-5 left-1/2 z-[100] flex w-[calc(100%-32px)] max-w-lg -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#0a1f3d] px-5 py-4 text-sm text-white shadow-2xl">
        <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${toast.kind === "error" ? "bg-[#e63946]" : "bg-[#ffd52e]"} text-[#0f2d52]`}>{toast.kind === "error" ? <X size={15} /> : <Check size={15} />}</span><span className="flex-1 leading-5">{toast.message}</span><button onClick={() => setToast(null)} aria-label="Tutup notifikasi"><X size={15} className="text-white/60" /></button>
      </motion.div>}
    </AnimatePresence>
  </section>;
}
