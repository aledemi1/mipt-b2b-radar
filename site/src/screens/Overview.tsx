import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import {
  cabinetClinic,
  clinicTopics,
  fmt,
  gapTone,
  indexPos,
  indexTone,
  monthActive,
  months,
  mult,
  num,
  periodCopy,
  praise,
  priorities,
  signals,
  strengths,
  withClinic,
  type Clinic,
  type Period,
  type Review,
} from "../data";
import { Card, Chip, Quote, YouMarket } from "../components/ui";

export function Overview({
  period,
  clinic,
  onReview,
}: {
  period: Period;
  clinic: string;
  onReview: (review: Review) => void;
}) {
  const current = cabinetClinic(clinic);
  if (!current.home) return <ClinicOverview clinic={current.clinic} id={current.id} />;
  const stats = periodCopy(period);
  const chart = months.map((item, index) => ({
    ...item,
    fade: monthActive(index, period) ? 1 : 0.28,
  }));

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Претензий за {stats.claimLabel}</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-[28px] leading-none font-bold tracking-[-0.02em]">{fmt(stats.claims)}</div>
            <Chip tone="bad">{stats.delta}</Chip>
          </div>
          <div className="mt-2 text-[12px] text-muted">
            {stats.prevPhrase} · {fmt(1246)} всего
          </div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Витрина / реальность</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-[28px] leading-none font-bold tracking-[-0.02em]">5,0</div>
            <span className="text-[12px] text-muted">на карте</span>
          </div>
          <div className="mt-1 text-[18px] font-bold text-bad">308</div>
          <div className="text-[12px] text-muted">отз. 1★ · 4 686 оценок · 479 негативных</div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Ушли к конкурентам</div>
          <div className="mt-1.5 text-[28px] leading-none font-bold tracking-[-0.02em]">{stats.left}</div>
          <div className="mt-2 text-[12px] leading-snug text-muted">{stats.leftNote}</div>
          <a className="mt-2 inline-block text-[12px] font-semibold text-accent" href="#/churn">
            Все случаи →
          </a>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Индекс против рынка</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-[28px] leading-none font-bold tracking-[-0.02em]">1,0×</div>
            <Chip tone="neutral">как рынок</Chip>
          </div>
          <div className="mt-2 text-[12px] text-muted">2,6 претензии на негативный отзыв · рынок 2,6</div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-muted">
            <span>0,5×</span>
            <div className="relative h-1 flex-1 rounded-full bg-[#EEEFF2]">
              <div
                className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent"
                style={{ left: `calc(${indexPos(1) * 100}% - 6px)` }}
              />
            </div>
            <span>2×</span>
          </div>
        </Card>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex flex-col gap-4">
          <Card className="px-5 py-4">
            <div className="mb-3.5 flex items-baseline justify-between gap-3">
              <h2 className="text-[14px] font-bold">Что исправить в первую очередь</h2>
              <div className="text-[12px] text-muted">Доля от 1 246 претензий · рынок — 720 клиник</div>
            </div>
            <div className="grid gap-3 lg:grid-cols-3">
              {priorities.map((item) => (
                <article key={item.name} className="flex flex-col gap-3 rounded-lg border border-line p-3.5">
                  <div className="flex items-start gap-2.5">
                    <div className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md bg-ink text-[12px] font-bold text-white">
                      {item.n}
                    </div>
                    <h3 className="text-[13.5px] leading-snug font-semibold">{item.name}</h3>
                  </div>
                  <div className="flex items-end gap-3">
                    <div className="flex h-16 items-end gap-1.5">
                      <div className="w-[26px] rounded-t-[3px] bg-accent" style={{ height: `${(item.you / 11) * 64}px` }} />
                      <div
                        className="w-[26px] rounded-t-[3px] bg-market"
                        style={{ height: `${Math.max(4, (item.market / 11) * 64)}px` }}
                      />
                    </div>
                    <div className="text-[12px]">
                      <div>
                        <span className="text-[18px] font-bold text-accent">{item.you}%</span>{" "}
                        <span className="text-muted">вы · {fmt(item.abs)}</span>
                      </div>
                      <div className="text-muted">
                        <span className="font-semibold">{item.market}%</span> рынок{" "}
                        <span className="font-semibold text-bad">{mult(item.you, item.market)}</span>
                      </div>
                    </div>
                  </div>
                  <button type="button" className="text-left" onClick={() => onReview(priorityReview(item))}>
                    <Quote text={item.quote} meta={item.meta} />
                  </button>
                  <div>
                    <div className="text-[11px] font-semibold text-muted">Действие</div>
                    <p className="mt-1 text-[12.5px] leading-snug">{item.action}</p>
                  </div>
                </article>
              ))}
            </div>
          </Card>

          <div className="grid gap-4 lg:grid-cols-2">
            <Card className="px-5 py-4">
              <h2 className="text-[14px] font-bold">Чем вы сильнее рынка</h2>
              <p className="mt-1 mb-3.5 text-[12px] text-muted">Претензий заметно меньше — аргументы для рекламы</p>
              <div className="flex flex-col gap-3">
                {strengths.map((item) => (
                  <div key={item.name}>
                    <div className="mb-1.5 flex justify-between gap-3 text-[13px]">
                      <span className="font-semibold">{item.name}</span>
                      <span className="text-muted">
                        <b className="text-good">{item.you}%</b> ({item.abs}) · рынок {item.market}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-accent" style={{ width: `${(item.you / 5) * 100}%` }} />
                    <div className="mt-1 h-1.5 rounded-full bg-market" style={{ width: `${(item.market / 5) * 100}%` }} />
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-lg bg-accent-soft px-3 py-2.5 text-[12.5px] leading-snug">
                <div className="mb-1 text-[11px] font-semibold text-accent">Формулировка</div>
                «Диагноз подтверждает второй врач — у нас в 2 раза меньше жалоб на ошибки, чем в среднем по Москве»
              </div>
            </Card>
            <Card className="px-5 py-4">
              <h2 className="text-[14px] font-bold">За что хвалят</h2>
              <p className="mt-1 mb-3.5 text-[12px] text-muted">Положительные упоминания в отзывах 4–5★</p>
              <div className="flex flex-col gap-2.5">
                {praise.map((item) => (
                  <div key={item.name} className="grid grid-cols-[130px_1fr_36px] items-center gap-2.5 text-[13px]">
                    <span>{item.name}</span>
                    <div className="h-2 overflow-hidden rounded-full bg-[#EEEFF2]">
                      <div className="h-full rounded-full bg-good" style={{ width: `${(item.n / 82) * 100}%` }} />
                    </div>
                    <span className="text-right font-semibold">{item.n}</span>
                  </div>
                ))}
              </div>
              <a className="mt-4 inline-block text-[12px] leading-snug text-muted" href="#/doctors?id=sokolova">
                Чаще всего по имени хвалят Соколову Е. В. (31) и Ким Д. А. (19) →
              </a>
            </Card>
          </div>
        </div>

        <Card className="px-4 py-4 xl:sticky xl:top-24">
          <div className="mb-3 flex items-baseline justify-between">
            <h2 className="text-[14px] font-bold">Требует внимания</h2>
            <span className="text-[12px] text-muted">за 30 дней</span>
          </div>
          <div className="flex flex-col gap-2.5">
            {signals.map((item) => (
              <a key={item.title} href={item.href} className="rounded-lg border border-line px-3.5 py-3 hover:border-market">
                <div className="flex items-center gap-2">
                  <Chip tone={item.tone}>{item.kind}</Chip>
                  <span className="text-[11px] text-muted">{item.when}</span>
                </div>
                <div className="mt-1.5 text-[13px] leading-snug font-semibold">{item.title}</div>
                <p className="mt-1 text-[12px] leading-snug text-muted">{item.desc}</p>
                <div className="mt-1.5 text-[12px] font-semibold text-accent">{item.link} →</div>
              </a>
            ))}
          </div>
        </Card>
      </div>

      <Card className="px-5 py-4">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-3">
          <h2 className="text-[14px] font-bold">Претензии по месяцам, вы против рынка</h2>
          <YouMarket />
        </div>
        <p className="mb-2 text-[12px] text-muted">На 100 отзывов · бледные месяцы вне выбранного периода</p>
        <div className="h-[240px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chart} barGap={2} barCategoryGap="28%">
              <CartesianGrid vertical={false} stroke="#EEEFF2" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#9A9DAB" }} axisLine={false} tickLine={false} />
              <YAxis domain={[2, 3.6]} tick={{ fontSize: 11, fill: "#9A9DAB" }} axisLine={false} tickLine={false} width={32} />
              <Tooltip
                cursor={{ fill: "#F6F6F8" }}
                contentStyle={{ border: "1px solid #E5E6EB", borderRadius: 8, fontSize: 12 }}
                formatter={(value, name) => [`${Number(value).toFixed(1).replace(".", ",")}`, name === "you" ? "Вы" : "Рынок"]}
              />
              <Bar dataKey="you" radius={[3, 3, 0, 0]}>
                {chart.map((item) => (
                  <Cell key={item.label} fill="#4F46E5" fillOpacity={item.fade} />
                ))}
              </Bar>
              <Bar dataKey="market" radius={[3, 3, 0, 0]}>
                {chart.map((item) => (
                  <Cell key={`${item.label}-m`} fill="#C4C7D1" fillOpacity={item.fade} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}

function priorityReview(item: (typeof priorities)[number]): Review {
  return {
    date: item.meta,
    daysAgo: 3,
    stars: item.n === 2 ? 2 : 1,
    category: item.name,
    quote: item.quote,
    doctor: item.n === 1 ? null : "Абрамян Г. Р.",
    flags: item.n === 3 ? ["left"] : [],
  };
}

function ClinicOverview({ clinic, id }: { clinic: Clinic; id: string }) {
  const topics = clinicTopics(clinic.name);
  const index = indexTone(clinic.index);
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Главная тема</div>
          <div className="mt-1.5 text-[18px] leading-tight font-bold tracking-[-0.02em]">{clinic.pain ?? "Мало данных"}</div>
          <div className="mt-2 text-[12px] text-muted">{clinic.painDetail}</div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Витрина / реальность</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-[28px] leading-none font-bold tracking-[-0.02em]">{num(clinic.rating)}</div>
            <span className="text-[12px] text-muted">на карте</span>
          </div>
          <div className="mt-1 text-[18px] font-bold text-bad">{fmt(clinic.oneStar)}</div>
          <div className="text-[12px] text-muted">
            отз. 1★ · {fmt(clinic.marks)} оценок · {fmt(clinic.negative)} негативных
          </div>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Ушли к конкурентам</div>
          <div className="mt-1.5 text-[28px] leading-none font-bold tracking-[-0.02em]">{clinic.left}</div>
          <div className="mt-2 text-[12px] text-muted">написали об этом в отзыве</div>
          <a className="mt-2 inline-block text-[12px] font-semibold text-accent" href={withClinic("/churn", id)}>
            Что есть в демо →
          </a>
        </Card>
        <Card className="px-4 py-4">
          <div className="text-[12px] text-muted">Индекс против рынка</div>
          <div className="mt-1.5 flex items-baseline gap-2">
            <div className="text-[28px] leading-none font-bold tracking-[-0.02em]">{index.label}</div>
            <Chip tone={index.tone}>{index.tone === "neutral" ? "как рынок" : index.tone === "bad" ? "выше рынка" : index.tone === "good" ? "ниже рынка" : "мало данных"}</Chip>
          </div>
          <div className="mt-2 text-[12px] text-muted">
            {clinic.perReview == null ? "мало негативных отзывов" : `${num(clinic.perReview)} претензии на негативный отзыв`} · рынок 2,6
          </div>
          {clinic.index != null ? (
            <div className="mt-3 flex items-center gap-2 text-[11px] text-muted">
              <span>0,5×</span>
              <div className="relative h-1 flex-1 rounded-full bg-[#EEEFF2]">
                <div
                  className="absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-accent"
                  style={{ left: `calc(${indexPos(clinic.index) * 100}% - 6px)` }}
                />
              </div>
              <span>2×</span>
            </div>
          ) : null}
        </Card>
      </div>

      <Card className="px-5 py-4">
        <div className="mb-3 flex items-baseline justify-between gap-3">
          <h2 className="text-[14px] font-bold">Темы против рынка</h2>
          <span className="text-[12px] text-muted">доля претензий · 720 клиник Москвы</span>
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

      <p className="text-[13px] leading-snug text-muted">
        График по месяцам и лента отзывов в демо разобраны только у Имплант Сити.{" "}
        <a className="font-semibold text-accent" href="#/overview">
          Открыть её кабинет
        </a>
      </p>
    </div>
  );
}

export function PrintSheet({ period, clinic }: { period: Period; clinic: string }) {
  const current = cabinetClinic(clinic);
  const stats = periodCopy(period);
  if (!current.home) {
    const index = indexTone(current.clinic.index);
    return (
      <div className="print-only hidden text-ink">
        <div className="text-[12px] text-muted">Пульс · {current.name} · демонстрация</div>
        <h1 className="mt-1 text-[22px] font-bold">Обзор · срез за всё время</h1>
        <p className="mt-1 text-[13px]">
          Оценка {num(current.clinic.rating)}. Отзывов на 1 звезду {fmt(current.clinic.oneStar)}. Ушли: {current.clinic.left}. Индекс к рынку {index.label}.
        </p>
      </div>
    );
  }
  return (
    <div className="print-only hidden text-ink">
      <div className="text-[12px] text-muted">Пульс · Имплант Сити · демонстрация</div>
      <h1 className="mt-1 text-[22px] font-bold">Обзор · {stats.phrase}</h1>
      <p className="mt-1 text-[13px]">
        Претензий {fmt(stats.claims)} ({stats.delta}). Ушли к конкурентам: {stats.left}. Индекс к рынку 1,0×.
      </p>
      <h2 className="mt-4 text-[14px] font-bold">Что исправить</h2>
      <ol className="mt-2 list-decimal pl-5 text-[13px]">
        {priorities.map((item) => (
          <li key={item.name} className="mt-2">
            <b>
              {item.name} — {item.you}% против {item.market}% у рынка
            </b>
            <div>{item.action}</div>
          </li>
        ))}
      </ol>
    </div>
  );
}
