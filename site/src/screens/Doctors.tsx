import { useState } from "react";
import {
  cabinetClinic,
  claims,
  churnCases,
  doctorStatus,
  doctors,
  quarters,
  rivalDoctors,
  withClinic,
  type DoctorStatus,
} from "../data";
import { Card, Chip, Quote } from "../components/ui";

export function Doctors({ clinic, doctorId }: { clinic: string; doctorId: string | null }) {
  const current = cabinetClinic(clinic);
  const [status, setStatus] = useState<"all" | DoctorStatus>("all");
  const roster = doctors.filter((item) => item.clinic === current.name);
  const visible = roster.filter((item) => status === "all" || item.status === status);
  const selected = visible.find((item) => item.id === doctorId) ?? visible[0] ?? roster[0];
  const quotes = selected?.quotes
    ? selected.quotes
    : [...claims, ...churnCases]
        .filter((item) => item.doctor === selected?.name)
        .slice(0, 2)
        .map((item) => ({ quote: item.quote, date: item.date, stars: item.stars }));
  if (!selected) {
    return <Card className="px-5 py-8 text-[13px] text-muted">В отзывах этой клиники врачей по имени нет.</Card>;
  }
  const maxQ = Math.max(...selected.quarters, 1);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[12px] text-muted">Статус</span>
        {(
          [
            ["all", "все"],
            ["up", "Растёт"],
            ["watch", "На контроле"],
            ["strong", "Сильная сторона"],
            ["few", "Мало данных"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setStatus(id)}
            className={`rounded-full px-2.5 py-1 text-[12.5px] font-semibold ${status === id ? "bg-sidebar text-white" : "bg-white text-muted ring-1 ring-line"}`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)]">
        <Card className="overflow-hidden">
          <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <thead className="text-[11.5px] text-muted">
              <tr className="border-b border-line">
                {["Врач", "Похвал", "Претензий", "Кварталы", "Темы", "Статус"].map((label) => (
                  <th key={label} className="px-3 py-2 font-semibold first:pl-4">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {visible.map((item) => {
                const meta = doctorStatus[item.status];
                const active = item.id === selected.id;
                return (
                  <tr key={item.id} className="border-b border-line" style={{ background: active ? "#F3F2FE" : "white" }}>
                    <td className="px-4 py-2.5">
                      <a href={withClinic("/doctors", clinic, { id: item.id })} className="font-semibold">
                        {item.name}
                      </a>
                      <div className="text-[12px] text-muted">{item.spec}</div>
                    </td>
                    <td className="px-3 py-2.5 text-good">{item.praise}</td>
                    <td className={`px-3 py-2.5 font-semibold ${item.claims >= 15 ? "text-bad" : ""}`}>{item.claims}</td>
                    <td className="px-3 py-2.5">
                      <Bars values={item.quarters} alert={item.status === "up"} />
                    </td>
                    <td className="px-3 py-2.5 text-[12px] text-muted">{item.topics}</td>
                    <td className="px-3 py-2.5">
                      <Chip tone={meta.tone}>{meta.label}</Chip>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          </div>
          <p className="px-4 py-3 text-[12px] text-muted">
            Кварталы: {quarters.join(" · ")}. «Мало данных» — меньше 5 упоминаний, статус не присваиваем.
          </p>
        </Card>

        <Card className="px-5 py-4">
          <div className="text-[12px] text-muted">{selected.spec}</div>
          <h2 className="mt-1 text-[18px] font-bold tracking-[-0.02em]">{selected.name}</h2>
          <div className="mt-2">
            <Chip tone={doctorStatus[selected.status].tone}>{doctorStatus[selected.status].label}</Chip>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div>
              <div className="text-[12px] text-muted">Похвал</div>
              <div className="text-[24px] font-bold text-good">{selected.praise}</div>
            </div>
            <div>
              <div className="text-[12px] text-muted">Претензий</div>
              <div className={`text-[24px] font-bold ${selected.claims >= 15 ? "text-bad" : ""}`}>{selected.claims}</div>
            </div>
          </div>
          <div className="mt-4">
            <div className="mb-2 text-[12px] text-muted">Претензий за квартал</div>
            <div className="flex h-16 items-end gap-2">
              {selected.quarters.map((value, index) => (
                <div key={quarters[index]} className="flex flex-1 flex-col items-center gap-1">
                  <div
                    className="w-full rounded-t-[3px]"
                    style={{
                      height: `${Math.max(4, (value / maxQ) * 56)}px`,
                      background: selected.status === "up" && index === 3 ? "#B91C1C" : "#4F46E5",
                    }}
                  />
                  <span className="text-[10px] text-faint">{quarters[index]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 text-[13px]">
            <span className="text-muted">Главная тема · </span>
            <span className="font-semibold">{selected.topics}</span>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {quotes.map((item) => (
              <Quote key={item.quote} text={item.quote} meta={`${"★".repeat(item.stars)} · ${item.date}`} />
            ))}
          </div>
          <div className="mt-4 rounded-lg bg-canvas px-3 py-3 text-[13px] leading-snug">
            <div className="mb-1 text-[11px] font-semibold text-muted">Что сделать</div>
            {selected.action}
          </div>
        </Card>
      </div>

      {current.home ? <Card className="px-5 py-4">
        <h2 className="text-[14px] font-bold">Врачи конкурентов, которых хвалят</h2>
        <p className="mt-1 mb-3 text-[12px] text-muted">Названы по имени в отзывах 5★ клиник в радиусе 1 км</p>
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {rivalDoctors.map((item) => (
            <div key={item.name} className="rounded-lg border border-line px-3 py-3">
              <div className="font-semibold">{item.name}</div>
              <div className="text-[12px] text-muted">
                {item.clinic} · {item.spec}
              </div>
              <div className="mt-2 text-[13px]">
                <b className="text-good">{item.praise}</b> похвал
              </div>
              <div className="mt-1 text-[12.5px] text-quote">«{item.for}»</div>
            </div>
          ))}
        </div>
      </Card> : null}
    </div>
  );
}

function Bars({ values, alert }: { values: number[]; alert: boolean }) {
  const max = Math.max(...values, 1);
  return (
    <div className="flex h-6 items-end gap-0.5" aria-hidden="true">
      {values.map((value, index) => (
        <div
          key={index}
          className="w-1.5 rounded-t-[2px]"
          style={{
            height: `${Math.max(2, (value / max) * 22)}px`,
            background: alert && index === values.length - 1 ? "#B91C1C" : "#4F46E5",
          }}
        />
      ))}
    </div>
  );
}
