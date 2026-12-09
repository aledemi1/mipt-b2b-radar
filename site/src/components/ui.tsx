import type { ReactNode } from "react";
import { flagMeta, starColor, type Flag, type Review, type Tone } from "../data";

const tones: Record<Tone, string> = {
  bad: "bg-bad-bg text-bad",
  warn: "bg-warn-bg text-warn",
  good: "bg-good-bg text-good",
  neutral: "bg-[#EEEFF2] text-[#4B5563]",
  dim: "bg-canvas text-faint",
};

export function Chip({ children, tone }: { children: ReactNode; tone: Tone }) {
  return (
    <span className={`inline-flex items-center rounded-full px-[7px] py-0.5 text-[11px] font-semibold ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-[10px] border border-line bg-white ${className}`}>{children}</section>;
}

export function Quote({ text, meta }: { text: string; meta?: string }) {
  return (
    <blockquote className="relative rounded-[7px] bg-canvas py-2.5 pr-3 pl-7 text-[12.5px] leading-[1.45] text-quote">
      <span className="absolute top-0.5 left-2.5 font-['Georgia',serif] text-[22px] leading-none text-faint">„</span>
      {text}
      {meta ? <div className="mt-1.5 text-[11px] text-muted">{meta}</div> : null}
    </blockquote>
  );
}

export function YouMarket() {
  return (
    <div className="flex gap-3 text-[11px] text-muted">
      <span className="inline-flex items-center gap-1.5">
        <i className="h-2 w-2 rounded-[2px] bg-accent" /> вы
      </span>
      <span className="inline-flex items-center gap-1.5">
        <i className="h-2 w-2 rounded-[2px] bg-market" /> рынок
      </span>
    </div>
  );
}

export function ReviewDrawer({ review, onClose }: { review: Review; onClose: () => void }) {
  const action =
    review.category === "Навязчивые звонки и спам"
      ? "Проверить, кто получил номер после визита, и убрать клинику из обзвона."
      : review.category === "Цена выше озвученной"
        ? "Сверить озвученную по телефону вилку с тем, что попало в смету."
        : review.category === "Брак и переделка"
          ? "Открыть гарантийный случай, не выставлять переделку как новый счёт."
          : null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end bg-[#14151A]/30 print:hidden" onClick={onClose}>
      <aside
        className="flex h-full w-full max-w-[420px] flex-col bg-white shadow-[0_16px_48px_rgba(20,21,26,0.18)]"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-label="Отзыв"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <div className="text-[12px] text-muted">Яндекс.Карты · {review.date}</div>
            <div className="mt-1 text-[18px] font-bold tracking-[-0.02em]" style={{ color: starColor(review.stars) }}>
              {"★".repeat(review.stars)}
              <span className="text-faint">{"★".repeat(5 - review.stars)}</span>
            </div>
          </div>
          <button type="button" className="rounded-md px-2 py-1 text-[13px] text-muted hover:bg-canvas" onClick={onClose}>
            Закрыть
          </button>
        </div>
        <div className="flex flex-1 flex-col gap-4 overflow-auto px-5 py-5">
          <div className="text-[13px] font-semibold">{review.category}</div>
          <Quote text={review.quote} meta={review.doctor ? review.doctor : "врач не назван"} />
          <div className="flex flex-wrap gap-1.5">
            {review.flags.map((flag: Flag) => (
              <Chip key={flag} tone={flagMeta[flag].tone}>
                {flagMeta[flag].label}
              </Chip>
            ))}
            {review.flags.length === 0 ? <span className="text-[12px] text-faint">без флагов</span> : null}
          </div>
          {action ? (
            <div className="rounded-[8px] border border-line px-3 py-3">
              <div className="text-[11px] font-semibold tracking-wide text-muted uppercase">Что сделать</div>
              <p className="mt-1 text-[13px] leading-snug">{action}</p>
            </div>
          ) : null}
          {review.doctor ? (
            <a className="text-[13px] font-semibold text-accent" href={`#/doctors?id=${doctorId(review.doctor)}`}>
              Карточка врача →
            </a>
          ) : null}
        </div>
      </aside>
    </div>
  );
}

function doctorId(name: string) {
  const map: Record<string, string> = {
    "Абрамян Г. Р.": "abramyan",
    "Соколова Е. В.": "sokolova",
    "Ким Д. А.": "kim",
    "Лебедев М. И.": "lebedev",
    "Новикова Т. П.": "novikova",
    "Гусейнов Р. Ф.": "guseynov",
    "Орлова И. Н.": "orlova",
    "Шевченко П. А.": "shevchenko",
  };
  return map[name] ?? "abramyan";
}
