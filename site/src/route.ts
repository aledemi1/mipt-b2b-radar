import { useEffect, useState } from "react";
import { nav, type PageId } from "./data";

export type RouteState = {
  page: PageId | "home";
  flag: string | null;
  doctor: string | null;
};

function read(): RouteState {
  const raw = location.hash.startsWith("#") ? location.hash.slice(1) : "/";
  const [path = "/", query = ""] = raw.split("?");
  const params = new URLSearchParams(query);
  if (path === "/" || path === "") {
    return { page: "home", flag: null, doctor: null };
  }
  const page = nav.find((item) => item.href === `#${path}`)?.id ?? "home";
  return { page, flag: params.get("flag"), doctor: params.get("id") };
}

export function useRoute() {
  const [state, setState] = useState(read);
  useEffect(() => {
    const onChange = () => setState(read());
    window.addEventListener("hashchange", onChange);
    if (!location.hash) location.hash = "#/";
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return state;
}
