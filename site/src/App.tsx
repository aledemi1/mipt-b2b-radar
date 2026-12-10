import { useEffect, useState } from "react";
import { Shell } from "./components/Shell";
import { ReviewDrawer } from "./components/ui";
import type { Period, Review } from "./data";
import { useRoute } from "./route";
import { Claims } from "./screens/Claims";
import { Churn } from "./screens/Churn";
import { Clinics } from "./screens/Clinics";
import { Competitors } from "./screens/Competitors";
import { Doctors } from "./screens/Doctors";
import { Landing } from "./screens/Landing";
import { Overview, PrintSheet } from "./screens/Overview";

export default function App() {
  const route = useRoute();
  const [period, setPeriod] = useState<Period>("90");
  const [review, setReview] = useState<Review | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setReview(null);
  }, [route.page, route.flag, route.doctor, route.clinic]);

  useEffect(() => {
    if (!review) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setReview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [review]);

  if (route.page === "home") {
    return <Landing />;
  }

  return (
    <>
      <Shell page={route.page} period={period} clinic={route.clinic} onPeriod={setPeriod}>
        <div data-screen={route.page}>
          {route.page === "overview" ? <Overview period={period} clinic={route.clinic} onReview={setReview} /> : null}
          {route.page === "claims" ? <Claims period={period} clinic={route.clinic} flag={route.flag} onReview={setReview} /> : null}
          {route.page === "competitors" ? <Competitors clinic={route.clinic} /> : null}
          {route.page === "clinics" ? <Clinics clinic={route.clinic} /> : null}
          {route.page === "churn" ? <Churn period={period} clinic={route.clinic} onReview={setReview} /> : null}
          {route.page === "doctors" ? <Doctors clinic={route.clinic} doctorId={route.doctor} /> : null}
        </div>
      </Shell>
      <PrintSheet period={period} clinic={route.clinic} />
      {review ? <ReviewDrawer review={review} onClose={() => setReview(null)} /> : null}
    </>
  );
}
