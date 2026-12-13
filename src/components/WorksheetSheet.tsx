import { forwardRef } from "react";
import type { ObjectKind, Question, ShapeKind, Worksheet } from "@/lib/worksheet";
import { THEMES, answerLabel, getPatternAnswer } from "@/lib/worksheet";

const W = 794;
const H = 1123;

function wrapText(text: string, maxCharacters = 86) {
  const words = text.split(" ");
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxCharacters && current) {
      lines.push(current);
      current = word;
    } else current = next;
  }
  if (current) lines.push(current);
  return lines.slice(0, 2);
}

type SheetProps = {
  worksheet: Worksheet;
  answerMode?: boolean;
  className?: string;
  id?: string;
};

function ObjectIcon({ kind, x, y, size, color, pale }: { kind: ObjectKind; x: number; y: number; size: number; color: string; pale: string }) {
  const s = size / 24;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} aria-hidden="true">
      {kind === "apel" && <><path d="M12 6C7 3 2 7 3 14c1 6 5 8 9 6 4 2 8 0 9-6 1-7-4-11-9-8Z" fill={color} /><path d="M12 6c0-3 2-4 4-5" fill="none" stroke="#334155" strokeWidth="1.7" strokeLinecap="round" /><path d="M14 3c3-2 5-1 6 0-2 2-4 3-6 0Z" fill={pale} stroke={color} /></>}
      {kind === "bintang" && <path d="m12 1 3.2 6.6 7.3 1.1-5.3 5.1 1.3 7.2-6.5-3.4L5.5 21l1.3-7.2-5.3-5.1 7.3-1.1Z" fill={color} stroke={color} strokeLinejoin="round" />}
      {kind === "ikan" && <><path d="M3 12c4-7 11-8 16 0-5 8-12 7-16 0Z" fill={color} /><path d="m4 12-4-6v12Z" fill={pale} stroke={color} strokeWidth="1.5" /><circle cx="15" cy="10" r="1.2" fill="#fff" /></>}
      {kind === "daun" && <><path d="M21 2C9 1 2 7 4 15c2 7 12 8 16-1 2-4 1-8 1-12Z" fill={color} /><path d="M3 22 16 8M9 16l-1-6m5 2 5 1" fill="none" stroke={pale} strokeWidth="1.5" strokeLinecap="round" /></>}
      {kind === "bunga" && <><g fill={color}><circle cx="12" cy="5" r="5" /><circle cx="18" cy="10" r="5" /><circle cx="16" cy="17" r="5" /><circle cx="8" cy="17" r="5" /><circle cx="6" cy="10" r="5" /></g><circle cx="12" cy="12" r="4" fill={pale} /></>}
      {kind === "balon" && <><path d="M12 2C6 2 3 6 4 12c1 5 5 7 8 7s7-2 8-7c1-6-2-10-8-10Z" fill={color} /><path d="m10 19 2 3 2-3M12 22c-3 2 3 2 0 4" fill="none" stroke={color} strokeWidth="1.4" /></>}
    </g>
  );
}

export function ShapeIcon({ shape, x, y, size, color, pale }: { shape: ShapeKind; x: number; y: number; size: number; color: string; pale: string }) {
  const half = size / 2;
  if (shape === "lingkaran") return <circle cx={x} cy={y} r={half} fill={color} />;
  if (shape === "kotak") return <rect x={x - half} y={y - half} width={size} height={size} rx={size * 0.12} fill={color} />;
  if (shape === "segitiga") return <path d={`M${x} ${y - half}L${x + half} ${y + half}H${x - half}Z`} fill={color} stroke={color} strokeLinejoin="round" />;
  if (shape === "wajik") return <path d={`M${x} ${y - half}L${x + half} ${y}L${x} ${y + half}L${x - half} ${y}Z`} fill={color} />;
  if (shape === "bintang") return <path d={`M${x} ${y - half}l${size * 0.14} ${size * 0.3} ${size * 0.34} ${size * 0.05}-${size * 0.25} ${size * 0.23} ${size * 0.06} ${size * 0.33}-${size * 0.29}-${size * 0.15}-${size * 0.29} ${size * 0.15} ${size * 0.06}-${size * 0.33}-${size * 0.25}-${size * 0.23} ${size * 0.34}-${size * 0.05}Z`} fill={color} stroke={color} strokeLinejoin="round" />;
  return <path d={`M${x} ${y + half}C${x - size * 0.8} ${y} ${x - half} ${y - half} ${x} ${y - size * 0.15}C${x + half} ${y - half} ${x + size * 0.8} ${y} ${x} ${y + half}Z`} fill={color} stroke={pale} strokeWidth="0.5" />;
}

function QuestionContent({ question, x, y, width, height, accent, pale, dark, answerMode }: { question: Question; x: number; y: number; width: number; height: number; accent: string; pale: string; dark: string; answerMode: boolean }) {
  const ink = "#24332f";
  const muted = "#71807b";
  if (question.kind === "count") {
    const small = question.count > 10;
    return <g>
      {Array.from({ length: question.count }, (_, index) => <ObjectIcon key={index} kind={question.object} x={x + 40 + (index % 5) * (small ? 21 : 25)} y={y + 29 + Math.floor(index / 5) * (small ? 18 : 24)} size={small ? 13 : 18} color={accent} pale={pale} />)}
      {question.options.map((option, index) => {
        const correct = answerMode && option === question.count;
        return <g key={option}>
          <circle cx={x + width - 120 + index * 40} cy={y + height / 2 + 4} r={correct ? 18 : 15} fill={correct ? accent : "#fff"} stroke={correct ? accent : "#a8b3af"} strokeWidth={correct ? 3 : 1.5} />
          <text x={x + width - 120 + index * 40} y={y + height / 2 + 10} textAnchor="middle" fontSize="17" fontWeight="700" fill={correct ? "#fff" : ink}>{option}</text>
        </g>;
      })}
    </g>;
  }
  if (question.kind === "arithmetic") {
    const result = question.operator === "+" ? question.a + question.b : question.a - question.b;
    const parts = [
      { value: question.a, blank: question.missing === "left" },
      { value: question.b, blank: question.missing === "right" },
      { value: result, blank: question.missing === "result" },
    ];
    return <g>
      <text x={x + 40} y={y + (question.showObjects ? height * 0.48 : height * 0.57)} fontSize={height < 120 ? 28 : 34} fontWeight="700" fill={ink}>
        {parts.map((part, index) => <tspan key={index}>
          {index === 1 ? ` ${question.operator} ` : index === 2 ? " = " : ""}
          {part.blank ? (answerMode ? ` ${part.value} ` : " ____ ") : part.value}
        </tspan>)}
      </text>
      {answerMode && <path d={`M${x + 38} ${y + height * 0.64}h${Math.min(width - 65, 235)}`} stroke={accent} strokeWidth="2" strokeLinecap="round" />}
      {question.showObjects && <g transform={`translate(0 ${height * 0.18})`}>
        {Array.from({ length: question.a }, (_, i) => <circle key={`a${i}`} cx={x + 45 + i * 15} cy={y + height * 0.55} r="4.5" fill={accent} />)}
        <text x={x + 45 + question.a * 15 + 3} y={y + height * 0.55 + 5} fontSize="14" fill={muted}>+</text>
        {Array.from({ length: question.b }, (_, i) => <circle key={`b${i}`} cx={x + 65 + question.a * 15 + i * 15} cy={y + height * 0.55} r="4.5" fill={dark} opacity="0.65" />)}
      </g>}
    </g>;
  }
  if (question.kind === "sequence") {
    const answer = question.values[question.missingIndex] as number;
    return <g>
      {question.values.map((value, index) => {
        const missing = index === question.missingIndex;
        const bx = x + 35 + index * ((width - 75) / 5);
        const by = y + (height > 125 ? 35 : 22);
        return <g key={index}>
          <rect x={bx} y={by} width="42" height="40" rx="9" fill={missing ? (answerMode ? accent : "#fff") : pale} stroke={missing ? accent : "#d2dad6"} strokeWidth={missing ? 2 : 1} />
          <text x={bx + 21} y={by + 27} textAnchor="middle" fontSize="18" fontWeight="700" fill={missing && answerMode ? "#fff" : ink}>{missing ? (answerMode ? answer : "?") : value}</text>
        </g>;
      })}
      <text x={x + 37} y={y + height - 20} fontSize="12" fill={muted}>Pilihan:</text>
      {question.options.map((option, index) => <g key={option}>
        {answerMode && option === answer && <circle cx={x + 111 + index * 54} cy={y + height - 25} r="17" fill="none" stroke={accent} strokeWidth="2.5" />}
        <text x={x + 111 + index * 54} y={y + height - 19} textAnchor="middle" fontSize="17" fontWeight={answerMode && option === answer ? 700 : 500} fill={answerMode && option === answer ? accent : ink}>{option}</text>
      </g>)}
    </g>;
  }
  if (question.kind === "syllable") {
    const answer = question.syllables[question.missingIndex] as string;
    const fontSize = question.syllables.length > 4 ? 20 : 25;
    return <g>
      <text x={x + 38} y={y + 25} fontSize="11.5" fill={muted}>Petunjuk: {question.context}</text>
      <text x={x + 38} y={y + (height > 125 ? 67 : 56)} fontSize={fontSize} fontWeight="700" fill={ink}>
        {question.syllables.map((part, index) => <tspan key={index}>{index === question.missingIndex ? (answerMode ? `[${part}]` : "[ ____ ]") : part}{index < question.syllables.length - 1 ? " · " : ""}</tspan>)}
      </text>
      {question.options.map((option, index) => {
        const correct = answerMode && option === answer;
        return <g key={`${option}-${index}`}>
          <rect x={x + 38 + index * 78} y={y + height - 45} width="66" height="30" rx="15" fill={correct ? accent : "#fff"} stroke={correct ? accent : "#c8d1cd"} />
          <text x={x + 71 + index * 78} y={y + height - 24} textAnchor="middle" fontSize="15" fontWeight="600" fill={correct ? "#fff" : ink}>{option}</text>
        </g>;
      })}
      <text x={x + width - 28} y={y + height - 23} textAnchor="end" fontSize="12" fill={accent}>{answerMode ? question.word : ""}</text>
    </g>;
  }
  if (question.kind === "trace") {
    const long = question.text.length > 8;
    const size = long ? 28 : 36;
    const positions = long ? [45, 265, 490] : [50, 285, 510];
    return <g>
      <text x={x + 42} y={y + 22} fontSize="11" fill={muted}>Contoh kata: {question.word}</text>
      {[0.52, 0.72, 0.92].map((fraction) => <line key={fraction} x1={x + 34} x2={x + width - 32} y1={y + height * fraction} y2={y + height * fraction} stroke={fraction === 0.72 ? "#c1cec8" : "#e0e7e3"} strokeWidth="1" strokeDasharray={fraction === 0.72 ? "4 4" : undefined} />)}
      {positions.map((position, index) => <text key={position} x={x + position} y={y + height * 0.73} fontSize={size} fontWeight="600" fill={index === 0 || answerMode ? dark : "#fff"} stroke={index === 0 || answerMode ? "none" : "#9aaba4"} strokeWidth={index === 0 || answerMode ? 0 : 0.8} strokeDasharray={index === 0 || answerMode ? undefined : "2 2"}>{question.text}</text>)}
    </g>;
  }
  const nextShape = getPatternAnswer(question);
  return <g>
    {question.sequence.map((shape, index) => <ShapeIcon key={index} shape={shape} x={x + 43 + index * 34} y={y + (height > 125 ? 54 : 43)} size={19} color={index % 2 ? dark : accent} pale={pale} />)}
    <rect x={x + 268} y={y + (height > 125 ? 36 : 25)} width="34" height="34" rx="7" fill={answerMode ? pale : "#fff"} stroke={accent} strokeWidth="1.5" strokeDasharray={answerMode ? undefined : "4 3"} />
    {answerMode && <ShapeIcon shape={nextShape} x={x + 285} y={y + (height > 125 ? 53 : 42)} size={19} color={accent} pale={pale} />}
    {question.options.map((shape, index) => <g key={shape}>
      <circle cx={x + 80 + index * 80} cy={y + height - 25} r="22" fill={answerMode && shape === nextShape ? pale : "#fff"} stroke={answerMode && shape === nextShape ? accent : "#d5deda"} strokeWidth={answerMode && shape === nextShape ? 2.5 : 1} />
      <ShapeIcon shape={shape} x={x + 80 + index * 80} y={y + height - 25} size={19} color={index % 2 ? dark : accent} pale={pale} />
    </g>)}
  </g>;
}

export const WorksheetSheet = forwardRef<SVGSVGElement, SheetProps>(function WorksheetSheet({ worksheet, answerMode = false, className, id }, ref) {
  const { config, questions } = worksheet;
  const theme = THEMES[config.theme];
  const mono = config.colorMode === "mono";
  const accent = mono ? "#3f4a46" : theme.accent;
  const pale = mono ? "#f0f2f1" : theme.pale;
  const dark = mono ? "#1f2925" : theme.dark;
  const isTrace = config.topic === "menulis";
  const cols = isTrace ? 1 : 2;
  const rows = Math.ceil(questions.length / cols);
  const rowHeight = isTrace ? Math.min(100, 665 / rows) : questions.length === 6 ? 165 : questions.length === 8 ? 145 : questions.length === 10 ? 125 : 112;
  const cellWidth = isTrace ? 698 : 341;
  const startY = isTrace ? 270 : 257;
  const contentBottom = startY + rows * rowHeight;
  const answerSummary = config.topic === "menulis"
    ? "Panduan: jiplak contoh pada setiap baris; perhatikan arah gerakan, ukuran huruf, dan jarak antar kata."
    : questions.map((question) => `${question.id}. ${answerLabel(question)}`).join("   ·   ");
  const answerSummaryLines = wrapText(answerSummary, 118);

  return <svg ref={ref} id={id} className={className} xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label={`${answerMode ? "Kunci jawaban" : "Worksheet"} ${worksheet.title}`} fontFamily="Arial, Helvetica, sans-serif">
    <rect width={W} height={H} fill="#fff" />
    <path d={`M0 0H${W}V12H0Z`} fill={accent} />
    <circle cx="740" cy="72" r="62" fill={pale} />
    <circle cx="740" cy="72" r="36" fill="none" stroke={accent} strokeWidth="1.5" strokeDasharray="4 7" opacity="0.65" />
    {config.theme === "angkasa" ? <ShapeIcon shape="bintang" x={740} y={72} size={30} color={accent} pale={pale} /> : config.theme === "laut" ? <ObjectIcon kind="ikan" x={723} y={57} size={34} color={accent} pale={pale} /> : config.theme === "matahari" ? <ObjectIcon kind="bunga" x={723} y={55} size={34} color={accent} pale={pale} /> : <ObjectIcon kind="daun" x={723} y={55} size={34} color={accent} pale={pale} />}

    <text x="48" y="48" fontSize="12" fontWeight="700" letterSpacing="2.2" fill={accent}>{config.brand.trim().toUpperCase() || "RUANGTUMBUH"}</text>
    <text x="48" y="96" fontSize="31" fontWeight="700" fill={dark}>{answerMode ? `Kunci · ${worksheet.title}` : worksheet.title}</text>
    <text x="48" y="126" fontSize="12" fill="#66736e">Nama</text>
    <line x1="86" x2="290" y1="128" y2="128" stroke="#9eaaa5" />
    <text x="91" y="124" fontSize="13" fill={dark}>{config.childName}</text>
    <text x="320" y="126" fontSize="12" fill="#66736e">Kelas</text>
    <line x1="356" x2="474" y1="128" y2="128" stroke="#9eaaa5" />
    <text x="361" y="124" fontSize="13" fill={dark}>{config.className}</text>
    <text x="503" y="126" fontSize="12" fill="#66736e">Tanggal</text>
    <line x1="554" x2="674" y1="128" y2="128" stroke="#9eaaa5" />

    <rect x="48" y="153" width="698" height="76" rx="16" fill={pale} />
    <circle cx="79" cy="191" r="16" fill={accent} />
    <path d="M73 191h12M79 185v12" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    <text x="108" y="183" fontSize="13.5" fontWeight="700" fill={dark}>Petunjuk belajar</text>
    <text x="108" y="202" fontSize="12" fill="#52605b">
      {wrapText(worksheet.instruction).map((line, index) => <tspan key={line} x="108" dy={index === 0 ? 0 : 15}>{line}</tspan>)}
    </text>

    <text x="48" y="249" fontSize="10" fontWeight="700" letterSpacing="1.3" fill={accent}>{answerMode ? "JAWABAN & CARA MEMERIKSA" : "MARI BERLATIH"}</text>
    <text x="746" y="249" textAnchor="end" fontSize="10" fill="#87928d">{questions.length} aktivitas</text>

    {questions.map((question, index) => {
      const col = isTrace ? 0 : index % 2;
      const row = isTrace ? index : Math.floor(index / 2);
      const x = 48 + col * 357;
      const y = startY + row * rowHeight;
      return <g key={question.id}>
        <rect x={x} y={y} width={cellWidth} height={rowHeight - 10} rx="14" fill={index % 2 ? "#fcfdfc" : pale} fillOpacity={index % 2 ? 1 : mono ? 0.55 : 0.38} stroke="#e0e6e2" />
        <circle cx={x + 19} cy={y + 19} r="11" fill={accent} />
        <text x={x + 19} y={y + 23} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#fff">{question.id}</text>
        <QuestionContent question={question} x={x} y={y} width={cellWidth} height={rowHeight - 10} accent={accent} pale={pale} dark={dark} answerMode={answerMode} />
      </g>;
    })}

    {!answerMode && !isTrace && questions.length <= 8 && <g>
      <rect x="48" y={contentBottom + 12} width="698" height={Math.max(90, 975 - contentBottom)} rx="16" fill="none" stroke="#cbd5d0" strokeDasharray="6 5" />
      <text x="70" y={contentBottom + 42} fontSize="12" fontWeight="700" fill={dark}>Ceritakan caramu</text>
      <text x="70" y={contentBottom + 63} fontSize="11.5" fill="#74817c">Soal mana yang paling menarik? Gambar atau tulis strategi yang kamu gunakan.</text>
      <line x1="70" x2="720" y1={contentBottom + 92} y2={contentBottom + 92} stroke="#d9e0dc" />
      <line x1="70" x2="720" y1={contentBottom + 122} y2={contentBottom + 122} stroke="#d9e0dc" />
    </g>}

    {answerMode && <g>
      <rect x="48" y={Math.max(contentBottom + 15, 960)} width="698" height="62" rx="13" fill={pale} />
      <text x="66" y={Math.max(contentBottom + 39, 984)} fontSize="11" fontWeight="700" fill={dark}>Ringkasan jawaban</text>
      <text x="66" y={Math.max(contentBottom + 56, 1001)} fontSize="9.5" fill="#5d6a65">{answerSummaryLines.map((line, index) => <tspan key={line} x="66" dy={index === 0 ? 0 : 13}>{line}</tspan>)}</text>
    </g>}

    <line x1="48" x2="746" y1="1064" y2="1064" stroke="#e0e6e2" />
    <text x="48" y="1087" fontSize="10" fill="#7c8883">{worksheet.skill}</text>
    <text x="746" y="1087" textAnchor="end" fontSize="10" fontWeight="700" fill={accent}>{answerMode ? "KUNCI · 02" : "LEMBAR · 01"}</text>
    <text x="397" y="1107" textAnchor="middle" fontSize="8.5" letterSpacing="1" fill="#a0aaa5">DIBUAT DENGAN RUANGTUMBUH · UNTUK BELAJAR YANG BERMAKNA</text>
  </svg>;
});
