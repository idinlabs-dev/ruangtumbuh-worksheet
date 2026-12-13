import Image from "next/image";
import { BookOpen, BookText, Gamepad2, MoonStar, Sparkles, Video, Wrench } from "lucide-react";
import { Reveal } from "./Reveal";

const DIGITAL_CATEGORIES = [
  {
    number: "01",
    title: "Edukasi Anak",
    description: "Beragam materi pembelajaran, worksheet, dan aktivitas edukatif untuk orang tua, guru, maupun pendidik.",
    icon: BookOpen,
    accent: "#e63946",
    soft: "#ffe8ea",
  },
  {
    number: "02",
    title: "Produk Islami",
    description: "Koleksi materi dan referensi Islami untuk kebutuhan edukasi dan pembelajaran keluarga.",
    icon: MoonStar,
    accent: "#109b6c",
    soft: "#e3f8ef",
  },
  {
    number: "03",
    title: "Perpustakaan Digital",
    description: "Beragam koleksi bahan bacaan, ebook, dan referensi digital untuk menambah wawasan.",
    icon: BookText,
    accent: "#6352d9",
    soft: "#eeebff",
  },
  {
    number: "04",
    title: "Game Edukasi",
    description: "Permainan edukatif dan kuis interaktif yang menjadi pilihan produk digital menarik.",
    icon: Gamepad2,
    accent: "#d98200",
    soft: "#fff4cc",
  },
  {
    number: "05",
    title: "Tutorial",
    description: "Materi panduan dan pembelajaran yang membantu pengguna mempelajari berbagai keterampilan.",
    icon: Video,
    accent: "#008fb3",
    soft: "#e2f7fc",
  },
  {
    number: "06",
    title: "Tool Digital",
    description: "Kumpulan alat bantu digital untuk mendukung berbagai kebutuhan dan aktivitas online.",
    icon: Wrench,
    accent: "#0093dd",
    soft: "#e3f3ff",
  },
];

export function DigitalProductsBanner() {
  return (
    <section id="produk-digital" className="relative overflow-hidden bg-gradient-to-b from-white via-[#f4faff] to-[#f4faff] py-16 sm:py-24">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#e3f3ff] px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0077b6]">
              <Sparkles size={13} className="text-[#e63946]" /> Ekosistem Produk Digital
            </p>
            <h2 className="max-w-3xl font-display text-4xl leading-[1.02] tracking-[-0.04em] text-[#0f2d52] sm:text-5xl">
              Enam kategori pilihan <em className="font-normal text-[#0093dd]">dalam satu tempat.</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#486584]">
            Dari lembar kerja anak, materi Islami, hingga alat bantu digital—semua dirancang ceria, praktis, dan siap pakai.
          </p>
        </Reveal>

        <Reveal delay={0.08} className="mt-10 overflow-hidden rounded-[28px] border-2 border-[#bfe2fc] bg-white p-2.5 shadow-[0_24px_60px_rgba(0,147,221,0.14)] sm:p-4">
          <div className="relative overflow-hidden rounded-[20px] bg-[#dff1ff]">
            <Image
              src="/images/banner-produk-digital.jpg"
              alt="Banner 6 kategori produk digital: Edukasi Anak, Produk Islami, Perpustakaan Digital, Game Edukasi, Tutorial, dan Tool Digital"
              width={1344}
              height={756}
              className="block h-auto w-full object-cover"
              priority
            />
          </div>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {DIGITAL_CATEGORIES.map((cat, index) => (
            <Reveal
              key={cat.title}
              delay={0.05 * index}
              className="group flex items-start gap-4 rounded-2xl border border-[#d7e7f5] bg-white p-5 transition duration-300 hover:-translate-y-1 hover:border-[#0093dd]/40 hover:shadow-[0_14px_34px_rgba(0,147,221,0.1)]"
            >
              <span
                className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl transition-transform group-hover:scale-105"
                style={{ backgroundColor: cat.soft, color: cat.accent }}
              >
                <cat.icon size={22} />
              </span>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-black tracking-widest" style={{ color: cat.accent }}>
                    {cat.number}
                  </span>
                  <h3 className="font-display text-xl leading-tight text-[#0f2d52]">{cat.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-[#526f8e]">{cat.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
