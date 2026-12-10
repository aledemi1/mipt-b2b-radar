import { useEffect, useRef, useState, type ReactNode } from "react";
import { cabinetClinic, cabinetClinics, doctors, nav, periodCopy, periods, withClinic, type PageId, type Period } from "../data";

const icons: Record<PageId, ReactNode> = {
  overview: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="9" rx="1.5" />
      <rect x="14" y="3" width="7" height="5" rx="1.5" />
      <rect x="14" y="12" width="7" height="9" rx="1.5" />
      <rect x="3" y="16" width="7" height="5" rx="1.5" />
    </svg>
  ),
  claims: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M8 6h12M8 12h12M8 18h8" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </svg>
  ),
  competitors: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.2" />
    </svg>
  ),
  clinics: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M4 6h16M4 12h16M4 18h10" />
    </svg>
  ),
  churn: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  doctors: (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <circle cx="12" cy="8" r="3" />
      <path d="M5 19c1.4-3 3.8-4.5 7-4.5S17.6 16 19 19" />
    </svg>
  ),
};

const titles: Record<PageId, string> = {
  overview: "Обзор",
  claims: "Претензии",
  competitors: "Конкуренты",
  clinics: "Все клиники",
  churn: "Ушедшие пациенты",
  doctors: "Врачи",
};

export function Shell({
  page,
  period,
  clinic,
  onPeriod,
  children,
}: {
  page: PageId;
  period: Period;
  clinic: string;
  onPeriod: (period: Period) => void;
  children: ReactNode;
}) {
  const current = cabinetClinic(clinic);
  const copy = periodCopy(period);
  const doctorCount = doctors.filter((item) => item.clinic === current.name).length;
  const near = `Расстояния от ${current.clinic.address}`;
  const subtitle = current.home
    ? page === "overview"
      ? `${current.name} против 720 стоматологий Москвы · ${copy.phrase}`
      : page === "claims"
        ? "1 246 претензий из 479 негативных отзывов · доли считаются за всё время"
        : page === "competitors"
          ? `${near} · сравнение за всё время`
          : page === "clinics"
            ? `Демонстрационная выборка · ${current.name} закреплена сверху`
            : page === "churn"
              ? "Пациенты, которые прямо написали, что ушли в другую клинику"
              : `${doctorCount} врачей названы в отзывах по имени · 146 похвал, 118 претензий`
    : page === "overview"
      ? `${current.name} против 720 стоматологий Москвы · срез за всё время`
      : page === "claims"
        ? `Восемь тем ${current.name} против рынка · срез за всё время`
        : page === "competitors"
          ? near
          : page === "clinics"
            ? `Демонстрационная выборка · ${current.name} закреплена сверху`
            : page === "churn"
              ? `Пациенты ${current.name}, которые написали, что ушли`
              : `${doctorCount} врача названы в отзывах по имени`;

  return (
    <div className="no-print flex min-h-screen bg-canvas text-ink">
      <aside className="sticky top-0 hidden h-screen w-[216px] shrink-0 flex-col overflow-y-auto bg-sidebar px-3 py-4 text-white lg:flex">
        <a href="#/" className="flex items-center gap-2 px-2 pb-4">
          <div className="grid h-6 w-6 place-items-center rounded-md bg-accent text-[13px] font-bold">П</div>
          <div className="text-[15px] font-bold tracking-[-0.01em]">Пульс</div>
        </a>
        <ClinicMenu page={page} clinicId={current.id} tone="dark" />
        <nav className="mt-1 flex flex-col gap-0.5" aria-label="Разделы">
          {nav.map((item) => {
            const active = item.id === page;
            return (
              <a
                key={item.id}
                href={withClinic(item.href, current.id)}
                aria-current={active ? "page" : undefined}
                className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-[13px] ${active ? "bg-white/10 font-semibold text-white" : "text-[#A6A9B6] hover:bg-white/10 hover:text-white"}`}
              >
                {icons[item.id]}
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="px-2 pt-3 text-[11px] leading-relaxed text-[#8B8F9C]">
          <div>Источник: Яндекс.Карты</div>
          <div>720 клиник · 22 000 отзывов</div>
          <div>Обновлено 12 сен</div>
          <div className="mt-2 text-[#6B6F7B]">Цифры демонстрационные</div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 border-b border-line bg-white/90 backdrop-blur">
          <div className="flex flex-wrap items-center gap-3 border-b border-line px-3 py-2 lg:hidden">
            <a href="#/" className="grid h-6 w-6 place-items-center rounded-md bg-accent text-[13px] font-bold text-white">П</a>
            <a href="#/" className="text-[14px] font-bold">Пульс</a>
            <ClinicMenu page={page} clinicId={current.id} tone="light" />
            <div className="flex gap-1 overflow-auto">
              {nav.map((item) => (
                <a
                  key={item.id}
                  href={withClinic(item.href, current.id)}
                  className={`shrink-0 rounded-full px-2.5 py-1 text-[12px] ${item.id === page ? "bg-sidebar text-white" : "bg-canvas text-muted"}`}
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3.5 lg:px-6">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-[22px] leading-none font-bold tracking-[-0.02em]">{titles[page]}</h1>
                <ChipDemo />
              </div>
              <p className="mt-1.5 max-w-3xl text-[13px] text-muted">{subtitle}</p>
            </div>
            <div className="flex items-center gap-2">
              {current.home ? (
                <div className="flex rounded-lg bg-canvas p-0.5" role="group" aria-label="Период">
                  {periods.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={period === item.id}
                      onClick={() => onPeriod(item.id)}
                      className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold ${period === item.id ? "bg-white text-ink shadow-sm" : "text-muted"}`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="rounded-lg bg-canvas px-2.5 py-1.5 text-[12.5px] font-semibold text-muted">Срез за всё время</div>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg border border-line bg-white px-3 py-1.5 text-[12.5px] font-semibold hover:bg-canvas"
              >
                Скачать PDF
              </button>
            </div>
          </div>
        </header>
        <main className="px-5 py-5 lg:px-6 lg:py-6">{children}</main>
      </div>
    </div>
  );
}

function ChipDemo() {
  return <span className="rounded-full bg-canvas px-2 py-0.5 text-[11px] font-semibold text-muted">демо</span>;
}

function ClinicMenu({ page, clinicId, tone }: { page: PageId; clinicId: string; tone: "dark" | "light" }) {
  const current = cabinetClinic(clinicId);
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const dark = tone === "dark";

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: MouseEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={`relative ${dark ? "mb-3" : ""}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        onClick={() => setOpen((value) => !value)}
        className={`flex w-full items-center justify-between gap-2 rounded-lg text-left ${dark ? "bg-white/[0.06] px-3 py-2.5 text-white" : "max-w-[210px] border border-line bg-white px-2.5 py-1.5 text-ink"}`}
      >
        <span className="min-w-0">
          <span className={`block truncate font-semibold ${dark ? "text-[13px]" : "text-[12.5px]"}`}>{current.name}</span>
          {dark ? <span className="block truncate text-[11px] text-[#A6A9B6]">{current.clinic.address}</span> : null}
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`shrink-0 ${open ? "rotate-180" : ""} ${dark ? "text-[#C4C7D1]" : "text-muted"}`} aria-hidden="true">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {open ? (
        <div role="listbox" aria-label="Клиника" className={`absolute left-0 z-30 mt-1 w-full min-w-[200px] overflow-hidden rounded-lg py-1 shadow-lg ${dark ? "bg-[#22232a] ring-1 ring-white/10" : "border border-line bg-white"}`}>
          {cabinetClinics.map((item) => {
            const row = cabinetClinic(item.id);
            const active = item.id === current.id;
            return (
              <a
                key={item.id}
                role="option"
                aria-selected={active}
                href={withClinic(`/${page}`, item.id)}
                onClick={() => setOpen(false)}
                className={`block px-3 py-2 ${active ? (dark ? "bg-white/10" : "bg-canvas") : dark ? "hover:bg-white/10" : "hover:bg-canvas"}`}
              >
                <span className={`block text-[13px] ${active ? "font-semibold" : ""} ${dark ? "text-white" : "text-ink"}`}>{row.name}</span>
                <span className={`block text-[11px] ${dark ? "text-[#A6A9B6]" : "text-muted"}`}>{row.clinic.address}</span>
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
