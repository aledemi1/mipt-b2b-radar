import { useState } from "react";
import {
  cabinetClinic,
  categories,
  categoryGroup,
  claims,
  clinicTopics,
  flagMeta,
  fmt,
  gapTone,
  groups,
  starColor,
  stars,
  withClinic,
  withinPeriod,
  type Flag,
  type Period,
  type Review,
} from "../data";
import { Card, Chip } from "../components/ui";

const flags: { id: "all" | Flag; label: string }[] = [
  { id: "all", label: "Все" },
  { id: "left", label: "Ушёл" },
  { id: "dms", label: "ДМС" },
  { id: "court", label: "Суд" },
];

export function Claims({
  period,
  clinic,
  flag,
  onReview,
}: {
  period: Period;
  clinic: string;
  flag: string | null;
  onReview: (review: Review) => void;
}) {
  const [group, setGroup] = useState("all");
  const [showMinor, setShowMinor] = useState(false);
  const current = cabinetClinic(clinic);
  if (!current.home) return <ClinicClaims name={current.name} />;
  const activeFlag = flags.some((item) => item.id === flag) ? flag : "all";
  const visibleCategories = categories.filter((item) => !item.minor || showMinor);
  const rows = claims.filter((item) => {
    if (!withinPeriod(item.daysAgo, period)) return false;
    if (activeFlag !== "all" && !item.flags.includes(activeFlag as Flag)) return false;
    if (group !== "all" && categoryGroup[item.category] !== group) return false;
    return true;
  });

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <label className="text-[12px] text-muted">
          Группа
          <select
            className="ml-2 rounded-lg border border-line bg-white px-2 py-1.5 text-[13px]"
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="all">Все группы</option>
            {groups.map((item) => (
              <option key={item.name}>{item.name}</option>
            ))}
          </select>
        </label>
        <div className="flex rounded-lg bg-white p-0.5 ring-1 ring-line">
          {flags.map((item) => (
            <a
              key={item.id}
              href={item.id === "all" ? withClinic("/claims", clinic) : withClinic("/claims", clinic, { flag: item.id })}
              className={`rounded-md px-2.5 py-1 text-[12.5px] font-semibold ${activeFlag === item.id ? "bg-sidebar text-white" : "text-muted"}`}
            >
              {item.label}
            </a>
          ))}
        </div>
        <span className="text-[12px] text-muted">{rows.length} в выборке периода</span>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.8fr)]">
        <Card className="px-5 py-4">
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h2 className="text-[14px] font-bold">Вы против рынка</h2>
            <span className="text-[12px] text-muted">доля претензий</span>
          </div>
          <div className="flex flex-col gap-3">
            {visibleCategories.map((item) => {
              const tone = gapTone(item.you, item.market);
              return (
                <div key={item.name}>
                  <div className="mb-1 flex items-start justify-between gap-3 text-[13px]">
                    <span className="font-semibold">{item.name}</span>
                    <span className="shrink-0 text-right text-muted">
                      <b className="text-accent">{item.you}%</b> ({fmt(item.abs)}) · рынок {item.market}%
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="h-1.5 rounded-full bg-accent" style={{ width: `${(item.you / 11) * 100}%` }} />
                      <div className="mt-1 h-1.5 rounded-full bg-market" style={{ width: `${(item.market / 11) * 100}%` }} />
                    </div>
                    <Chip tone={tone.tone}>{tone.label}</Chip>
                  </div>
                </div>
              );
            })}
          </div>
          <button type="button" className="mt-4 text-[12.5px] font-semibold text-accent" onClick={() => setShowMinor((v) => !v)}>
            {showMinor
              ? "Скрыть мелкие категории"
              : "Ещё 43 категории — 499 претензий (40%), ни в одной разрыв с рынком больше 1 п.п."}
          </button>
        </Card>

        <div className="flex flex-col gap-4">
          <Card className="px-5 py-4">
            <h2 className="text-[14px] font-bold">По группам</h2>
            <div className="mt-3 flex h-3 overflow-hidden rounded-full">
              {groups.map((item) => (
                <div key={item.name} style={{ width: `${item.pct}%`, background: item.color }} />
              ))}
            </div>
            <div className="mt-3 flex flex-col gap-2">
              {groups.map((item) => (
                <div key={item.name} className="flex items-center justify-between text-[13px]">
                  <span className="inline-flex items-center gap-2">
                    <i className="h-2 w-2 rounded-sm" style={{ background: item.color }} />
                    {item.name}
                  </span>
                  <span className="text-muted">
                    <b className="text-ink">{item.pct}%</b> ({fmt(item.abs)}) · рынок {item.market}%
                  </span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="px-5 py-4">
            <h2 className="text-[14px] font-bold">По оценкам</h2>
            <p className="mt-1 mb-3 text-[12px] text-muted">Негативными считаем отзывы 1–3★</p>
            <div className="flex flex-col gap-2.5">
              {stars.map((item) => (
                <div key={item.star} className="grid grid-cols-[28px_1fr_auto] items-center gap-2 text-[13px]">
                  <span className="font-bold" style={{ color: starColor(item.star) }}>
                    ★{item.star}
                  </span>
                  <div className="h-2 overflow-hidden rounded-full bg-[#EEEFF2]">
                    <div className="h-full rounded-full bg-bad" style={{ width: `${(item.reviews / 308) * 100}%` }} />
                  </div>
                  <span className="text-muted">
                    {fmt(item.reviews)} отз. · {fmt(item.claims)} прет.
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[12px] text-muted">Отзывы 1★ дают 72% претензий, в среднем 2,9 на отзыв</p>
          </Card>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="flex items-baseline justify-between px-5 py-4">
          <h2 className="text-[14px] font-bold">Последние претензии</h2>
          <span className="text-[12px] text-muted">{rows.length} за выбранный период</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
            <thead className="text-[11.5px] font-semibold text-muted">
              <tr className="border-y border-line">
                <th className="px-4 py-2 font-semibold">Дата</th>
                <th className="px-3 py-2 font-semibold">Категория</th>
                <th className="px-3 py-2 font-semibold">Цитата</th>
                <th className="px-3 py-2 font-semibold">Врач</th>
                <th className="px-3 py-2 font-semibold">Флаги</th>
                <th className="px-3 py-2 font-semibold" />
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-muted">
                    В этом периоде и фильтре претензий нет. Сбросьте группу или возьмите более длинный срок.
                  </td>
                </tr>
              ) : (
                rows.map((item) => (
                  <tr
                    key={`${item.date}-${item.quote.slice(0, 12)}`}
                    className="cursor-pointer border-b border-line hover:bg-[#FAFAFB]"
                    onClick={() => onReview(item)}
                  >
                    <td className="px-4 py-2.5 whitespace-nowrap">
                      <span className="font-semibold" style={{ color: starColor(item.stars) }}>
                        ★{item.stars}
                      </span>{" "}
                      {item.date}
                    </td>
                    <td className="px-3 py-2.5 whitespace-nowrap">{item.category}</td>
                    <td className="max-w-[360px] px-3 py-2.5 text-quote">
                      <span className="line-clamp-2">{item.quote}</span>
                    </td>
                    <td className={`px-3 py-2.5 whitespace-nowrap ${item.doctor ? "" : "text-faint"}`}>
                      {item.doctor ?? "не назван"}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex gap-1">
                        {item.flags.map((flagId) => (
                          <Chip key={flagId} tone={flagMeta[flagId].tone}>
                            {flagMeta[flagId].label}
                          </Chip>
                        ))}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <button type="button" className="font-semibold text-accent" onClick={() => onReview(item)}>
                        Открыть
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function ClinicClaims({ name }: { name: string }) {
  const topics = clinicTopics(name);
  return (
    <div className="flex flex-col gap-4">
      <Card className="px-5 py-4">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-[14px] font-bold">Вы против рынка</h2>
          <span className="text-[12px] text-muted">доля претензий · срез за всё время</span>
        </div>
        <div className="flex flex-col gap-3">
          {topics.map((item) => {
            const tone = item.you == null ? null : gapTone(item.you, item.market);
            return (
              <div key={item.name}>
                <div className="mb-1 flex items-start justify-between gap-3 text-[13px]">
                  <span className="font-semibold">{item.name}</span>
                  <span className="shrink-0 text-right text-muted">
                    {item.you == null ? "мало данных" : <b className="text-accent">{item.you}%</b>}
                    {item.of ? ` · ${item.of}` : ""} · рынок {item.market}%
                  </span>
                </div>
                {item.you != null ? (
                  <div className="flex items-center gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="h-1.5 rounded-full bg-accent" style={{ width: `${(item.you / 28) * 100}%` }} />
                      <div className="mt-1 h-1.5 rounded-full bg-market" style={{ width: `${(item.market / 28) * 100}%` }} />
                    </div>
                    {tone ? <Chip tone={tone.tone}>{tone.label}</Chip> : null}
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </Card>
      <Card className="px-5 py-8 text-center text-[13px] leading-snug text-muted">
        Ленты отзывов для {name} в демо нет. Цитаты разобраны только у Имплант Сити.{" "}
        <a className="font-semibold text-accent" href="#/claims">
          Открыть её претензии
        </a>
      </Card>
    </div>
  );
}
