import { useState } from "react";
import {
  cabinetClinic,
  clinics,
  distanceKm,
  distLabel,
  fmt,
  heat,
  heatCategories,
  heatStyle,
  num,
  offers,
  weaker,
} from "../data";
import { Card, Chip } from "../components/ui";

export function Competitors({ clinic }: { clinic: string }) {
  const current = cabinetClinic(clinic);
  const [radius, setRadius] = useState<0.4 | 1>(1);
  const [copied, setCopied] = useState<string | null>(null);
  const nearby = clinics
    .map((item) => ({ ...item, km: distanceKm(current.name, item) }))
    .filter((item) => item.name === current.name || item.km <= radius)
    .sort((a, b) => (a.name === current.name ? -1 : b.name === current.name ? 1 : a.km - b.km));
  const names = nearby.map((item) => item.name);

  async function copy(text: string, clinic: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(clinic);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="text-[12px] text-muted">
          Радиус
          <select
            className="ml-2 rounded-lg border border-line bg-white px-2 py-1.5 text-[13px]"
            value={radius}
            onChange={(event) => setRadius(event.target.value === "0.4" ? 0.4 : 1)}
          >
            <option value="1">1 км</option>
            <option value="0.4">0,4 км</option>
          </select>
        </label>
        <span className="text-[12px] text-muted">
          {Math.max(0, nearby.length - 1)} клиник в радиусе, без вас · расстояние от {current.clinic.address}
        </span>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] border-collapse text-left text-[13px]">
            <thead className="text-[11.5px] font-semibold text-muted">
              <tr className="border-b border-line">
                {["Клиника", "Расстояние", "Рейтинг", "Оценок", "Отзывов 1★", "Претензий на отзыв", "Главная боль", "Ушли"].map(
                  (label) => (
                    <th key={label} className="px-3 py-2 font-semibold first:pl-4">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {nearby.map((item) => {
                const you = item.name === current.name;
                return (
                <tr key={item.name} className="border-b border-line" style={{ background: you ? "#F3F2FE" : "white" }}>
                  <td className="px-4 py-2.5">
                    <div className="font-semibold" style={{ color: you ? "#4F46E5" : "#14151A" }}>
                      {item.name} {you ? <Chip tone="neutral">вы</Chip> : null}
                    </div>
                    <div className="text-[12px] text-muted">{item.address}</div>
                  </td>
                  <td className="px-3 py-2.5">{distLabel(item.km)}</td>
                  <td className="px-3 py-2.5 font-semibold">{num(item.rating)}</td>
                  <td className="px-3 py-2.5">{fmt(item.marks)}</td>
                  <td className="px-3 py-2.5">{fmt(item.oneStar)}</td>
                  <td className="px-3 py-2.5">{item.perReview == null ? "—" : num(item.perReview)}</td>
                  <td className="px-3 py-2.5">
                    <div className={item.pain ? "font-semibold" : "text-faint"}>{item.pain ?? "—"}</div>
                    <div className="text-[12px] text-muted">{item.painDetail}</div>
                  </td>
                  <td className="px-3 py-2.5">{item.left}</td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card className="overflow-hidden px-5 py-4">
        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[14px] font-bold">Категория × клиника</h2>
          <span className="text-[12px] text-muted">доля претензий</span>
        </div>
        <p className="mb-3 text-[12px] text-muted">Серые ячейки — меньше 5 претензий, процент не показываем</p>
        <div className="mb-3 flex flex-wrap items-center gap-1.5 text-[11px] text-muted">
          <span>0</span>
          {[
            ["#F3F2FE", "<4%"],
            ["#DEDCFB", "4–7"],
            ["#B4AEF5", "8–13"],
            ["#7C73EC", "14–21"],
            ["#4F46E5", "22%+"],
          ].map(([color, label]) => (
            <span key={label} className="inline-flex items-center gap-1">
              <i className="h-3 w-6 rounded-sm" style={{ background: color }} />
              {label}
            </span>
          ))}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-[12px]">
            <thead>
              <tr>
                <th className="px-2 py-2 text-left font-semibold text-muted">Категория</th>
                {names.map((name) => (
                  <th key={name} className="px-1 py-2 text-center font-semibold text-muted">
                    {name === current.name ? "Вы" : name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {heatCategories.map((category) => (
                <tr key={category}>
                  <td className="px-2 py-1 font-medium">{category}</td>
                  {names.map((name) => {
                    const cell = heat[category]?.[name];
                    const style = heatStyle(cell?.pct ?? null);
                    return (
                      <td key={name} className="px-1 py-1">
                        <div className="rounded-md px-1 py-1.5 text-center" style={style}>
                          <div className="font-semibold">{cell?.pct == null ? "—" : `${cell.pct}%`}</div>
                          <div className="text-[10.5px] opacity-80">{cell?.of ?? ""}</div>
                        </div>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {current.home ? <div className="grid gap-4 lg:grid-cols-2">
        <Card className="px-5 py-4">
          <h2 className="text-[14px] font-bold">Их слабости → ваши офферы</h2>
          <p className="mt-1 mb-3 text-[12px] text-muted">Жёлтая метка — та же боль есть у вас, сначала исправьте</p>
          <div className="flex flex-col gap-3">
            {offers
              .filter((item) => names.includes(item.clinic))
              .map((item) => (
                <div key={item.clinic} className="rounded-lg border border-line p-3">
                  <div className="text-[12px] text-muted">
                    {item.clinic} · {item.dist} · {item.weak} · {item.pct}
                  </div>
                  <p className="mt-1 text-[14px] font-semibold">{item.text}</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <Chip tone={item.tone}>{item.status}</Chip>
                    <button
                      type="button"
                      className="text-[12.5px] font-semibold text-accent"
                      onClick={() => void copy(item.text, item.clinic)}
                    >
                      {copied === item.clinic ? "Скопировано" : "Скопировать"}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </Card>
        <Card className="px-5 py-4">
          <h2 className="text-[14px] font-bold">Где конкуренты сильнее вас</h2>
          <div className="mt-3 flex flex-col gap-3">
            {weaker.map((item) => (
              <div key={item.cat} className="border-b border-line pb-3 last:border-0">
                <div className="text-[13px] font-semibold">{item.cat}</div>
                <div className="mt-1 text-[12.5px] text-muted">
                  Вы {item.you} · {item.who} {item.them}
                </div>
                <p className="mt-1 text-[12.5px] leading-snug">{item.note}</p>
              </div>
            ))}
          </div>
        </Card>
      </div> : null}
    </div>
  );
}
