import { useState } from "react";
import { cabinetClinic, churnCases, churnSnapshot, fmt, withinPeriod, type Period, type Review } from "../data";
import { Card } from "../components/ui";

export function Churn({
  period,
  clinic,
  onReview,
}: {
  period: Period;
  clinic: string;
  onReview: (review: Review) => void;
}) {
  const current = cabinetClinic(clinic);
  const [mode, setMode] = useState<"all" | "clinic" | "doctor">("all");
  if (!current.home) {
    return (
      <Card className="px-5 py-6">
        <div className="text-[12px] text-muted">Написали, что ушли</div>
        <div className="mt-1 text-[28px] leading-none font-bold tracking-[-0.02em]">{current.clinic.left}</div>
        <p className="mt-3 max-w-xl text-[13px] leading-snug text-muted">
          Это число из отзывов {current.name}. Куда именно ушли и цитаты в демо есть только у Имплант Сити.{" "}
          <a className="font-semibold text-accent" href="#/churn">
            Открыть её список
          </a>
        </p>
      </Card>
    );
  }
  const snap = churnSnapshot(period);
  const maxDest = Math.max(...snap.destinations.map((item) => item.n));
  const maxReason = Math.max(...snap.reasons.map((item) => item.n));
  const rows = churnCases.filter((item) => {
    if (!withinPeriod(item.daysAgo, period)) return false;
    if (mode === "clinic") return Boolean(item.to);
    if (mode === "doctor") return Boolean(item.doctor);
    return true;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 md:grid-cols-3">
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Написали, что ушли</div>
          <div className="mt-1 text-[28px] leading-none font-bold tracking-[-0.02em]">{snap.total}</div>
          <div className="mt-2 text-[12px] text-muted">
            {snap.share} · {snap.market}
          </div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Клиника названа</div>
          <div className="mt-1 text-[28px] leading-none font-bold">{snap.namedClinic}</div>
          <div className="mt-2 text-[12px] text-muted">из {snap.total} случаев периода</div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Врач назван</div>
          <div className="mt-1 text-[28px] leading-none font-bold">{snap.namedDoctor}</div>
          <div className="mt-2 text-[12px] text-muted">можно открыть карточку</div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="px-5 py-4">
          <h2 className="text-[14px] font-bold">Куда ушли</h2>
          <div className="mt-3 flex flex-col gap-2.5">
            {snap.destinations.map((item) => (
              <div key={item.name} className="grid grid-cols-[160px_1fr_28px] items-center gap-2 text-[13px]">
                <span>{item.name}</span>
                <div className="h-2 overflow-hidden rounded-full bg-[#EEEFF2]">
                  <div className="h-full rounded-full bg-accent" style={{ width: `${(item.n / maxDest) * 100}%` }} />
                </div>
                <span className="text-right font-semibold">{item.n}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card className="px-5 py-4">
          <h2 className="text-[14px] font-bold">Причины ухода</h2>
          <div className="mt-3 flex flex-col gap-2.5">
            {snap.reasons.map((item) => (
              <div key={item.name}>
                <div className="mb-1 flex justify-between text-[13px]">
                  <span className="font-semibold">{item.name}</span>
                  <span className="text-muted">
                    {item.n} · {Math.round((item.n / snap.total) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-bad" style={{ width: `${(item.n / maxReason) * 100}%` }} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <h2 className="text-[14px] font-bold">Случаи</h2>
          <div className="flex rounded-lg bg-canvas p-0.5 text-[12.5px] font-semibold">
            {(
              [
                ["all", "Все"],
                ["clinic", "Клиника названа"],
                ["doctor", "Врач назван"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMode(id)}
                className={`rounded-md px-2.5 py-1 ${mode === id ? "bg-white shadow-sm" : "text-muted"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
            <thead className="text-[11.5px] text-muted">
              <tr className="border-y border-line">
                {["Дата", "Причина", "Цитата", "Куда ушёл", "Врач"].map((label) => (
                  <th key={label} className="px-4 py-2 font-semibold">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-muted">
                    В этом периоде таких случаев в демонстрационной выборке нет.
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr
                    key={`${item.date}-${item.category}`}
                    className="cursor-pointer border-b border-line hover:bg-[#FAFAFB]"
                    onClick={() => onReview(item)}
                  >
                    <td className="px-4 py-2.5 whitespace-nowrap">{item.date}</td>
                    <td className="px-4 py-2.5 whitespace-nowrap">{item.category}</td>
                    <td className="max-w-md px-4 py-2.5 text-quote">{item.quote}</td>
                    <td className={`px-4 py-2.5 ${item.to ? "" : "text-faint"}`}>{item.to ?? "не названа"}</td>
                    <td className={`px-4 py-2.5 ${item.doctor ? "" : "text-faint"}`}>{item.doctor ?? "не назван"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 text-[12px] text-muted">
          Показаны {rows.length} примера из {fmt(snap.total)} случаев периода
        </div>
      </Card>
    </div>
  );
}
