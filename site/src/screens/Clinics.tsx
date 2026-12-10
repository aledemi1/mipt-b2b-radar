import { useMemo, useState } from "react";
import { cabinetClinic, cabinetClinics, clinics, distanceKm, distLabel, fmt, indexTone, num, withClinic, type Clinic } from "../data";
import { Card, Chip } from "../components/ui";

const pageSize = 12;
const pains = ["Навязчивые звонки", "Навязывание лечения", "Цена выше озвученной", "Неверный диагноз", "ДМС «не страховой случай»", "Брак и переделка", "Задержка приёма", "Грубость администратора"];

export function Clinics({ clinic }: { clinic: string }) {
  const you = cabinetClinic(clinic);
  const youName = you.name;
  const [query, setQuery] = useState("");
  const [radius, setRadius] = useState("any");
  const [minMarks, setMinMarks] = useState(true);
  const [pain, setPain] = useState("any");
  const [sort, setSort] = useState("one");
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState<string[]>(["Ami Clinic", "Все свои", "Зуб.ру"]);
  const [compare, setCompare] = useState(false);

  const filtered = useMemo(() => {
    const placed = clinics.map((item) => ({ ...item, km: distanceKm(youName, item) }));
    const list = placed.filter((item) => {
      if (item.name === youName) return true;
      const hay = `${item.name} ${item.address}`.toLowerCase();
      if (query && !hay.includes(query.trim().toLowerCase())) return false;
      if (minMarks && item.marks < 30) return false;
      if (radius === "1" && item.km > 1) return false;
      if (radius === "2" && item.km > 2) return false;
      if (pain !== "any" && item.pain !== pain) return false;
      return true;
    });
    const you = list.filter((item) => item.name === youName);
    const rest = list.filter((item) => item.name !== youName);
    rest.sort((a, b) => {
      if (sort === "rating") return b.rating - a.rating;
      if (sort === "index") return (b.index ?? -1) - (a.index ?? -1);
      return b.oneStar - a.oneStar;
    });
    return [...you, ...rest];
  }, [minMarks, pain, query, radius, sort, youName]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, pages - 1);
  const slice = filtered.slice(safePage * pageSize, safePage * pageSize + pageSize);
  const picked = clinics.filter((item) => item.name === youName || selected.includes(item.name));
  const ordered = [...picked.filter((item) => item.name === youName), ...picked.filter((item) => item.name !== youName)];

  function toggle(name: string) {
    setSelected((current) => {
      if (current.includes(name)) return current.filter((item) => item !== name);
      if (current.length >= 6) return current;
      return [...current, name];
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(0);
          }}
          placeholder="Название или адрес"
          className="w-56 rounded-lg border border-line bg-white px-3 py-1.5 text-[13px]"
        />
        <select
          className="rounded-lg border border-line bg-white px-2 py-1.5 text-[13px]"
          value={radius}
          onChange={(event) => {
            setRadius(event.target.value);
            setPage(0);
          }}
        >
          <option value="any">Радиус: любой</option>
          <option value="1">Радиус: 1 км</option>
          <option value="2">Радиус: 2 км</option>
        </select>
        <button
          type="button"
          onClick={() => {
            setMinMarks((value) => !value);
            setPage(0);
          }}
          className={`rounded-lg px-2.5 py-1.5 text-[13px] font-semibold ${minMarks ? "bg-sidebar text-white" : "border border-line bg-white"}`}
        >
          Оценок: ≥ 30
        </button>
        <select
          className="rounded-lg border border-line bg-white px-2 py-1.5 text-[13px]"
          value={pain}
          onChange={(event) => {
            setPain(event.target.value);
            setPage(0);
          }}
        >
          <option value="any">Главная боль: любая</option>
          {pains.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <select
          className="rounded-lg border border-line bg-white px-2 py-1.5 text-[13px]"
          value={sort}
          onChange={(event) => setSort(event.target.value)}
        >
          <option value="one">Сортировка: отзывов 1★</option>
          <option value="rating">Сортировка: рейтинг</option>
          <option value="index">Сортировка: индекс к рынку</option>
        </select>
        <span className="text-[12px] text-muted">
          {filtered.length} в выборке · расстояние от {you.clinic.address} · выбрано {selected.length} из 6
        </span>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] border-collapse text-left text-[13px]">
            <thead className="text-[11.5px] font-semibold text-muted">
              <tr className="border-b border-line">
                {["", "Клиника", "Расст.", "Рейтинг", "Оценок", "1★", "Негативных", "На отзыв", "Главная боль", "Ушли", "Индекс"].map(
                  (label) => (
                    <th key={label} className="px-3 py-2 font-semibold first:pl-4">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody>
              {slice.map((item) => {
                const tone = indexTone(item.index);
                const you = item.name === youName;
                const on = selected.includes(item.name);
                const openId = cabinetClinics.find((row) => row.name === item.name)?.id;
                return (
                  <tr key={item.name} className="border-b border-line" style={{ background: you ? "#F3F2FE" : "white" }}>
                    <td className="px-4 py-2">
                      <input
                        type="checkbox"
                        aria-label={`Сравнить ${item.name}`}
                        disabled={you}
                        checked={you ? false : on}
                        onChange={() => toggle(item.name)}
                      />
                    </td>
                    <td className="px-3 py-2">
                      <div className="font-semibold">
                        {openId ? (
                          <a href={withClinic("/overview", openId)}>
                            {item.name}
                          </a>
                        ) : (
                          item.name
                        )}
                        {you ? <Chip tone="neutral">вы</Chip> : null}
                      </div>
                      <div className="text-[12px] text-muted">{item.address}</div>
                    </td>
                    <td className="px-3 py-2">{distLabel(item.km)}</td>
                    <td className="px-3 py-2 font-semibold">{num(item.rating)}</td>
                    <td className="px-3 py-2">{fmt(item.marks)}</td>
                    <td className="px-3 py-2">{fmt(item.oneStar)}</td>
                    <td className="px-3 py-2">{fmt(item.negative)}</td>
                    <td className="px-3 py-2">{item.perReview == null ? "—" : num(item.perReview)}</td>
                    <td className="px-3 py-2">
                      <div className={item.pain ? "font-semibold" : "text-faint"}>{item.pain ?? item.painDetail}</div>
                      {item.pain ? <div className="text-[12px] text-muted">{item.painDetail}</div> : null}
                    </td>
                    <td className="px-3 py-2">{item.left}</td>
                    <td className="px-3 py-2">
                      <Chip tone={tone.tone}>{tone.label}</Chip>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between px-4 py-3 text-[12px] text-muted">
          <span>
            {safePage * pageSize + 1}–{Math.min(filtered.length, (safePage + 1) * pageSize)} из {filtered.length}
          </span>
          <div className="flex gap-2">
            <button type="button" className="rounded-md border border-line px-2 py-1" disabled={safePage === 0} onClick={() => setPage(safePage - 1)}>
              Назад
            </button>
            <button
              type="button"
              className="rounded-md border border-line px-2 py-1"
              disabled={safePage >= pages - 1}
              onClick={() => setPage(safePage + 1)}
            >
              Дальше
            </button>
          </div>
        </div>
      </Card>

      <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-[0_8px_24px_rgba(20,21,26,0.08)]">
        <div className="text-[13px]">
          <b>{selected.length}</b> клиник к сравнению с «{youName}»
          {selected.length >= 6 ? <span className="text-muted"> · это максимум</span> : null}
        </div>
        <div className="flex gap-2">
          <button type="button" className="px-2 text-[13px] text-muted" onClick={() => setSelected([])}>
            Снять
          </button>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => setCompare(true)}
            className="rounded-lg bg-accent px-3 py-1.5 text-[13px] font-semibold text-white disabled:opacity-40"
          >
            Сравнить выбранные
          </button>
        </div>
      </div>

      {compare ? <Compare clinics={ordered} youName={youName} onClose={() => setCompare(false)} /> : null}
    </div>
  );
}

function Compare({ clinics: rows, youName, onClose }: { clinics: Clinic[]; youName: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-40 flex items-end justify-center bg-[#14151A]/30 p-4 sm:items-center" onClick={onClose}>
      <div className="max-h-[80vh] w-full max-w-5xl overflow-auto rounded-xl bg-white p-5" onClick={(event) => event.stopPropagation()} role="dialog" aria-label="Сравнение клиник">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-[16px] font-bold">Сравнение с «{youName}»</h2>
          <button type="button" onClick={onClose} className="text-[13px] text-muted">
            Закрыть
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-line text-[11.5px] text-muted">
                <th className="py-2 pr-3 font-semibold">Показатель</th>
                {rows.map((item) => (
                  <th key={item.name} className="px-3 py-2 font-semibold text-ink">
                    {item.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <Metric label="Рейтинг" values={rows.map((item) => num(item.rating))} />
              <Metric label="Отзывов 1★" values={rows.map((item) => fmt(item.oneStar))} />
              <Metric label="Претензий на отзыв" values={rows.map((item) => (item.perReview == null ? "—" : num(item.perReview)))} />
              <Metric label="Главная боль" values={rows.map((item) => item.pain ?? "мало данных")} />
              <Metric label="Ушли к другим" values={rows.map((item) => String(item.left))} />
              <Metric label="Индекс к рынку" values={rows.map((item) => indexTone(item.index).label)} />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, values }: { label: string; values: string[] }) {
  return (
    <tr className="border-b border-line">
      <td className="py-2 pr-3 text-muted">{label}</td>
      {values.map((value, index) => (
        <td key={`${label}-${index}`} className="px-3 py-2 font-medium">
          {value}
        </td>
      ))}
    </tr>
  );
}
