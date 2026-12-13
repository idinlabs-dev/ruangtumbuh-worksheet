import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  title: { default: "LibraryRoxy — Worksheet & Aktivitas Edukasi Anak", template: "%s · LibraryRoxy" },
  description: "Buat worksheet edukasi anak usia 4–9 tahun: numerasi, literasi, motorik, dan logika. Personalisasi, simpan, dan unduh PDF A4 lengkap dengan kunci jawaban.",
  keywords: ["worksheet anak", "edukasi anak", "lembar kerja TK", "lembar kerja SD", "aktivitas edukatif", "printable anak"],
  openGraph: { title: "LibraryRoxy — Satu lembar, satu langkah bertumbuh", description: "Materi dan worksheet siap pakai untuk orang tua, guru, dan pendidik.", locale: "id_ID", type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="id" className={`${jakarta.variable} ${fraunces.variable}`}><body className="bg-[#f4faff] font-sans text-[#0f2d52] antialiased">{children}</body></html>;
}
