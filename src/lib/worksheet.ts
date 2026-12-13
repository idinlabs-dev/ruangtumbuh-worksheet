export const TOPIC_IDS = ["berhitung", "penjumlahan", "pengurangan", "bilangan", "suku-kata", "menulis", "pola"] as const;
export type TopicId = (typeof TOPIC_IDS)[number];
export type Difficulty = "mudah" | "sedang" | "tantangan";
export type ThemeId = "hutan" | "laut" | "angkasa" | "matahari";
export type ColorMode = "warna" | "mono";
export type ObjectKind = "apel" | "bintang" | "ikan" | "daun" | "bunga" | "balon";
export type ShapeKind = "lingkaran" | "segitiga" | "kotak" | "wajik" | "bintang" | "hati";

export type WorksheetConfig = {
  title: string;
  childName: string;
  className: string;
  brand: string;
  topic: TopicId;
  difficulty: Difficulty;
  questionCount: 6 | 8 | 10 | 12;
  includeAnswerKey: boolean;
  colorMode: ColorMode;
  theme: ThemeId;
  seed: number;
};

type BaseQuestion = { id: number };
export type CountQuestion = BaseQuestion & { kind: "count"; count: number; object: ObjectKind; options: number[] };
export type ArithmeticQuestion = BaseQuestion & {
  kind: "arithmetic";
  a: number;
  b: number;
  operator: "+" | "−";
  answer: number;
  missing: "result" | "left" | "right";
  showObjects: boolean;
};
export type SequenceQuestion = BaseQuestion & { kind: "sequence"; values: number[]; missingIndex: number; options: number[] };
export type SyllableQuestion = BaseQuestion & { kind: "syllable"; word: string; syllables: string[]; missingIndex: number; options: string[]; context: string };
export type TraceQuestion = BaseQuestion & { kind: "trace"; text: string; word: string; guide: "letters" | "word" };
export type PatternQuestion = BaseQuestion & { kind: "pattern"; sequence: ShapeKind[]; options: ShapeKind[] };
export type Question = CountQuestion | ArithmeticQuestion | SequenceQuestion | SyllableQuestion | TraceQuestion | PatternQuestion;

export type Worksheet = { config: WorksheetConfig; title: string; instruction: string; skill: string; questions: Question[] };

export const TOPICS: Record<TopicId, { name: string; short: string; category: string; description: string; skill: string; instruction: string }> = {
  berhitung: { name: "Ayo Berhitung", short: "Berhitung", category: "Numerasi", description: "Hitung benda lalu lingkari lambang bilangan yang sesuai.", skill: "Korespondensi satu-satu & pengenalan angka", instruction: "Hitung setiap kelompok benda. Lingkari angka yang menunjukkan banyaknya benda." },
  penjumlahan: { name: "Penjumlahan Seru", short: "Penjumlahan", category: "Numerasi", description: "Gabungkan dua kelompok dan temukan bagian yang belum diketahui.", skill: "Menggabungkan kuantitas & fakta penjumlahan", instruction: "Perhatikan setiap kalimat matematika. Tuliskan bilangan yang tepat pada kotak kosong." },
  pengurangan: { name: "Pengurangan Ceria", short: "Pengurangan", category: "Numerasi", description: "Temukan sisa atau selisih tanpa hasil negatif.", skill: "Konsep sisa, selisih & operasi balik", instruction: "Selesaikan pengurangan berikut. Gunakan gambar atau hitungan balik untuk memeriksa." },
  bilangan: { name: "Pola Bilangan", short: "Pola bilangan", category: "Logika numerik", description: "Lengkapi deret maju, mundur, dan lompatan bilangan.", skill: "Urutan bilangan & penalaran pola", instruction: "Temukan aturan setiap deret. Pilih bilangan yang tepat untuk mengisi kotak kosong." },
  "suku-kata": { name: "Rangkai Suku Kata", short: "Suku kata", category: "Literasi", description: "Lengkapi kata sehari-hari dengan suku kata yang hilang.", skill: "Kesadaran fonologis & membaca permulaan", instruction: "Baca setiap kata dengan pelan. Lingkari suku kata yang dapat melengkapi kata tersebut." },
  menulis: { name: "Jejak Huruf & Kata", short: "Menulis", category: "Motorik halus", description: "Jiplak huruf dan kata dengan garis bantu yang nyaman.", skill: "Kontrol pensil & pembentukan huruf", instruction: "Mulai dari contoh berwarna gelap. Jiplak huruf atau kata dengan gerakan pensil yang tenang." },
  pola: { name: "Lanjutkan Pola", short: "Pola bentuk", category: "Logika visual", description: "Kenali unit berulang dan pilih bentuk selanjutnya.", skill: "Prediksi visual & pengenalan unit pengulang", instruction: "Perhatikan bentuk yang berulang. Lingkari pilihan bentuk yang tepat untuk melanjutkan pola." },
};

export const THEMES: Record<ThemeId, { name: string; accent: string; pale: string; dark: string }> = {
  hutan: { name: "Hutan", accent: "#109b6c", pale: "#e3f8ef", dark: "#0b4f38" },
  laut: { name: "Laut", accent: "#0093dd", pale: "#e3f3ff", dark: "#0f2d52" },
  angkasa: { name: "Angkasa", accent: "#4f5bd5", pale: "#eceeff", dark: "#232a6e" },
  matahari: { name: "Matahari", accent: "#e63946", pale: "#ffe8ea", dark: "#731620" },
};

export const DEFAULT_CONFIG: WorksheetConfig = {
  title: "Ayo Berhitung",
  childName: "",
  className: "",
  brand: "RUANGTUMBUH",
  topic: "berhitung",
  difficulty: "mudah",
  questionCount: 8,
  includeAnswerKey: true,
  colorMode: "warna",
  theme: "laut",
  seed: 240519,
};

const OBJECTS: ObjectKind[] = ["apel", "bintang", "ikan", "daun", "bunga", "balon"];
const SHAPES: ShapeKind[] = ["lingkaran", "segitiga", "kotak", "wajik", "bintang", "hati"];

type WordItem = { word: string; syllables: string[]; context: string };

const WORDS: Record<Difficulty, WordItem[]> = {
  mudah: [
    { word: "bola", syllables: ["bo", "la"], context: "Dimainkan di lapangan" },
    { word: "buku", syllables: ["bu", "ku"], context: "Dibaca di perpustakaan" },
    { word: "mata", syllables: ["ma", "ta"], context: "Dipakai untuk melihat" },
    { word: "kaki", syllables: ["ka", "ki"], context: "Dipakai untuk berjalan" },
    { word: "susu", syllables: ["su", "su"], context: "Minuman berwarna putih" },
    { word: "topi", syllables: ["to", "pi"], context: "Dipakai di kepala" },
    { word: "nasi", syllables: ["na", "si"], context: "Makanan pokok" },
    { word: "padi", syllables: ["pa", "di"], context: "Tumbuhan penghasil beras" },
    { word: "roti", syllables: ["ro", "ti"], context: "Makanan dari tepung" },
    { word: "gigi", syllables: ["gi", "gi"], context: "Dipakai untuk mengunyah" },
    { word: "mobil", syllables: ["mo", "bil"], context: "Kendaraan beroda empat" },
    { word: "meja", syllables: ["me", "ja"], context: "Tempat meletakkan buku" },
  ],
  sedang: [
    { word: "sepeda", syllables: ["se", "pe", "da"], context: "Dikayuh dengan kaki" },
    { word: "kelinci", syllables: ["ke", "lin", "ci"], context: "Hewan berkuping panjang" },
    { word: "jeruk", syllables: ["je", "ruk"], context: "Buah kaya vitamin C" },
    { word: "pensil", syllables: ["pen", "sil"], context: "Alat untuk menulis" },
    { word: "jendela", syllables: ["jen", "de", "la"], context: "Tempat masuk cahaya" },
    { word: "kebun", syllables: ["ke", "bun"], context: "Tempat menanam sayur" },
    { word: "lampu", syllables: ["lam", "pu"], context: "Memberi cahaya ruangan" },
    { word: "sendok", syllables: ["sen", "dok"], context: "Alat untuk menyendok" },
    { word: "bintang", syllables: ["bin", "tang"], context: "Berkedip di langit" },
    { word: "kembang", syllables: ["kem", "bang"], context: "Nama lain untuk bunga" },
    { word: "pasir", syllables: ["pa", "sir"], context: "Banyak ditemukan di pantai" },
    { word: "kertas", syllables: ["ker", "tas"], context: "Tempat menulis dan menggambar" },
  ],
  tantangan: [
    { word: "sekolah", syllables: ["se", "ko", "lah"], context: "Tempat kita belajar" },
    { word: "kupu-kupu", syllables: ["ku", "pu", "ku", "pu"], context: "Hewan yang mengalami metamorfosis" },
    { word: "persahabatan", syllables: ["per", "sa", "ha", "ba", "tan"], context: "Hubungan baik antar teman" },
    { word: "perpustakaan", syllables: ["per", "pus", "ta", "ka", "an"], context: "Tempat meminjam buku" },
    { word: "keluarga", syllables: ["ke", "lu", "ar", "ga"], context: "Orang-orang terdekat di rumah" },
    { word: "olahraga", syllables: ["o", "lah", "ra", "ga"], context: "Kegiatan untuk menyehatkan badan" },
    { word: "lingkungan", syllables: ["ling", "kung", "an"], context: "Sekolah menjaga kebersihan tempat ini" },
    { word: "petualangan", syllables: ["pe", "tu", "a", "lang", "an"], context: "Pengalaman seru dan penuh tantangan" },
    { word: "matahari", syllables: ["ma", "ta", "ha", "ri"], context: "Pusat tata surya" },
    { word: "kendaraan", syllables: ["ken", "da", "ra", "an"], context: "Alat transportasi" },
    { word: "pemandangan", syllables: ["pe", "man", "dang", "an"], context: "Panorama yang indah" },
    { word: "keberanian", syllables: ["ke", "be", "ra", "ni", "an"], context: "Sikap berani mencoba" },
  ],
};

const TRACE_SETS: Record<Difficulty, { text: string; word: string; guide: "letters" | "word" }[]> = {
  mudah: [
    { text: "A a", word: "apel", guide: "letters" }, { text: "B b", word: "bola", guide: "letters" },
    { text: "C c", word: "cangkir", guide: "letters" }, { text: "D d", word: "daun", guide: "letters" },
    { text: "E e", word: "ember", guide: "letters" }, { text: "F f", word: "foto", guide: "letters" },
    { text: "G g", word: "gigi", guide: "letters" }, { text: "H h", word: "hari", guide: "letters" },
    { text: "I i", word: "ikan", guide: "letters" }, { text: "J j", word: "jeruk", guide: "letters" },
    { text: "K k", word: "kaki", guide: "letters" }, { text: "L l", word: "lampu", guide: "letters" },
  ],
  sedang: [
    { text: "ba", word: "baju", guide: "letters" }, { text: "bu", word: "buku", guide: "letters" },
    { text: "ka", word: "kaki", guide: "letters" }, { text: "ki", word: "kucing", guide: "letters" },
    { text: "ma", word: "mata", guide: "letters" }, { text: "me", word: "meja", guide: "letters" },
    { text: "sa", word: "sapi", guide: "letters" }, { text: "su", word: "susu", guide: "letters" },
    { text: "ta", word: "tali", guide: "letters" }, { text: "ti", word: "topi", guide: "letters" },
    { text: "pa", word: "padi", guide: "letters" }, { text: "po", word: "pohon", guide: "letters" },
  ],
  tantangan: [
    { text: "buku", word: "Aku membaca buku.", guide: "word" }, { text: "sepeda", word: "Rani naik sepeda.", guide: "word" },
    { text: "sekolah", word: "Sekolahku bersih.", guide: "word" }, { text: "keluarga", word: "Aku sayang keluarga.", guide: "word" },
    { text: "matahari", word: "Matahari bersinar.", guide: "word" }, { text: "jendela", word: "Buka jendela kelas.", guide: "word" },
    { text: "kelinci", word: "Kelinci makan wortel.", guide: "word" }, { text: "persahabatan", word: "Persahabatan itu indah.", guide: "word" },
    { text: "olahraga", word: "Kami rajin olahraga.", guide: "word" }, { text: "lingkungan", word: "Jagalah lingkungan.", guide: "word" },
    { text: "perpustakaan", word: "Baca di perpustakaan.", guide: "word" }, { text: "keberanian", word: "Tumbuhkan keberanian.", guide: "word" },
  ],
};

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashSeed(config: WorksheetConfig) {
  const text = `${config.seed}-${config.topic}-${config.difficulty}-${config.questionCount}`;
  let hash = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function int(rng: () => number, min: number, max: number) {
  return Math.floor(rng() * (max - min + 1)) + min;
}

function pick<T>(rng: () => number, items: readonly T[]) {
  return items[Math.floor(rng() * items.length)] as T;
}

function shuffle<T>(rng: () => number, items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j] as T, copy[i] as T];
  }
  return copy;
}

function numberOptions(rng: () => number, answer: number, max: number) {
  const values = new Set<number>([answer]);
  const candidates = shuffle(rng, [answer - 2, answer - 1, answer + 1, answer + 2, answer + 3, answer - 3].filter((n) => n >= 0 && n <= max));
  for (const value of candidates) {
    values.add(value);
    if (values.size === 3) break;
  }
  while (values.size < 3) values.add(int(rng, 0, max));
  return shuffle(rng, [...values]);
}

function makeCount(rng: () => number, config: WorksheetConfig, id: number): CountQuestion {
  const max = config.difficulty === "mudah" ? 5 : config.difficulty === "sedang" ? 10 : 20;
  const count = int(rng, 1, max);
  return { id, kind: "count", count, object: pick(rng, OBJECTS), options: numberOptions(rng, count, Math.max(5, max)) };
}

function makeArithmetic(rng: () => number, config: WorksheetConfig, id: number): ArithmeticQuestion {
  const max = config.difficulty === "mudah" ? 5 : config.difficulty === "sedang" ? 10 : 20;
  const subtraction = config.topic === "pengurangan";
  let a: number;
  let b: number;
  if (subtraction) {
    a = int(rng, 2, max);
    b = int(rng, 1, a);
  } else {
    a = int(rng, 1, max - 1);
    b = int(rng, 1, max - a);
  }
  const result = subtraction ? a - b : a + b;
  const missing = config.difficulty === "tantangan" ? pick(rng, ["result", "left", "right"] as const) : "result";
  const answer = missing === "result" ? result : missing === "left" ? a : b;
  return { id, kind: "arithmetic", a, b, operator: subtraction ? "−" : "+", answer, missing, showObjects: config.difficulty === "mudah" };
}

function makeSequence(rng: () => number, config: WorksheetConfig, id: number): SequenceQuestion {
  const step = config.difficulty === "mudah" ? 1 : config.difficulty === "sedang" ? pick(rng, [1, 2, 5]) : pick(rng, [2, 3, 5, 10]);
  const descending = config.difficulty === "tantangan" && rng() > 0.45;
  const length = 5;
  const start = descending ? int(rng, step * 4 + 1, step * 8 + 10) : int(rng, 0, config.difficulty === "mudah" ? 8 : 20);
  const values = Array.from({ length }, (_, index) => start + (descending ? -1 : 1) * step * index);
  const missingIndex = int(rng, 1, length - 1);
  const answer = values[missingIndex] as number;
  return { id, kind: "sequence", values, missingIndex, options: numberOptions(rng, answer, Math.max(30, ...values)) };
}

function makeSyllable(rng: () => number, config: WorksheetConfig, id: number, deckItem?: WordItem): SyllableQuestion {
  const item = deckItem ?? pick(rng, WORDS[config.difficulty]);
  const missingIndex = config.difficulty === "mudah" && rng() > 0.5 ? item.syllables.length - 1 : int(rng, 0, item.syllables.length - 1);
  const answer = item.syllables[missingIndex] as string;
  const otherWords = shuffle(rng, WORDS[config.difficulty].filter((word) => word.word !== item.word));
  const alternatives = otherWords.flatMap((word) => word.syllables).filter((part) => part !== answer);
  const options = shuffle(rng, [answer, ...shuffle(rng, [...new Set(alternatives)]).slice(0, 2)]);
  return { id, kind: "syllable", ...item, missingIndex, options };
}

function makePattern(rng: () => number, config: WorksheetConfig, id: number): PatternQuestion {
  const unitLength = config.difficulty === "mudah" ? 2 : 3;
  const unit = shuffle(rng, SHAPES).slice(0, unitLength);
  if (config.difficulty === "sedang" && rng() > 0.5) unit[2] = unit[0] as ShapeKind;
  if (config.difficulty === "tantangan" && rng() > 0.55) unit.push(pick(rng, unit));
  const sequence = Array.from({ length: 7 }, (_, index) => unit[index % unit.length] as ShapeKind);
  const answer = unit[sequence.length % unit.length] as ShapeKind;
  const options = shuffle(rng, [answer, ...shuffle(rng, SHAPES.filter((shape) => shape !== answer)).slice(0, 2)]);
  return { id, kind: "pattern", sequence, options };
}

export function generateWorksheet(config: WorksheetConfig): Worksheet {
  const rng = mulberry32(hashSeed(config));
  const syllableDeck = config.topic === "suku-kata" ? shuffle(rng, WORDS[config.difficulty]) : [];
  const traceDeck = config.topic === "menulis" ? shuffle(rng, TRACE_SETS[config.difficulty]) : [];
  const questions: Question[] = Array.from({ length: config.questionCount }, (_, index) => {
    const id = index + 1;
    switch (config.topic) {
      case "berhitung": return makeCount(rng, config, id);
      case "penjumlahan":
      case "pengurangan": return makeArithmetic(rng, config, id);
      case "bilangan": return makeSequence(rng, config, id);
      case "suku-kata": return makeSyllable(rng, config, id, syllableDeck[index % syllableDeck.length]);
      case "menulis": return { id, kind: "trace", ...(traceDeck[index % traceDeck.length] as (typeof TRACE_SETS)[Difficulty][number]) };
      case "pola": return makePattern(rng, config, id);
    }
  });
  const topic = TOPICS[config.topic];
  return { config, title: config.title.trim() || topic.name, instruction: topic.instruction, skill: topic.skill, questions };
}

export function answerLabel(question: Question): string {
  switch (question.kind) {
    case "count": return String(question.count);
    case "arithmetic": return String(question.answer);
    case "sequence": return String(question.values[question.missingIndex]);
    case "syllable": return question.syllables[question.missingIndex] ?? "";
    case "trace": return question.text;
    case "pattern": return shapeLabel(getPatternAnswer(question));
  }
}

export function getPatternAnswer(question: Pick<PatternQuestion, "sequence">): ShapeKind {
  const { sequence } = question;
  for (let size = 1; size <= 4; size += 1) {
    if (sequence.every((shape, index) => shape === sequence[index % size])) {
      return sequence[sequence.length % size] ?? "lingkaran";
    }
  }
  return sequence[0] ?? "lingkaran";
}

function shapeLabel(shape: ShapeKind | undefined) {
  const labels: Record<ShapeKind, string> = { lingkaran: "lingkaran", segitiga: "segitiga", kotak: "kotak", wajik: "wajik", bintang: "bintang", hati: "hati" };
  return shape ? labels[shape] : "—";
}

export function isWorksheetConfig(value: unknown): value is WorksheetConfig {
  if (!value || typeof value !== "object") return false;
  const config = value as Partial<WorksheetConfig>;
  return TOPIC_IDS.includes(config.topic as TopicId)
    && ["mudah", "sedang", "tantangan"].includes(config.difficulty ?? "")
    && [6, 8, 10, 12].includes(config.questionCount ?? 0)
    && typeof config.seed === "number"
    && Object.keys(THEMES).includes(config.theme ?? "")
    && ["warna", "mono"].includes(config.colorMode ?? "")
    && typeof config.title === "string"
    && typeof config.childName === "string"
    && typeof config.className === "string"
    && typeof config.brand === "string"
    && typeof config.includeAnswerKey === "boolean";
}
