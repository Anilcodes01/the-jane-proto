"use client";

import { useEffect, useState } from "react";
type Theme = "system" | "light" | "dark";
const key = "jane-protocol-theme";
export default function ThemeSwitcher() {
  const [theme, setTheme] = useState<Theme>("system");
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    function apply() {
      let preference: Theme = "system";
      try { const saved = localStorage.getItem(key); if(saved === "light" || saved === "dark") preference = saved; } catch {}
      setTheme(preference);
      document.documentElement.dataset.theme = preference === "system" ? media.matches ? "dark" : "light" : preference;
    }
    apply(); media.addEventListener("change", apply); window.addEventListener("storage", apply);
    return () => { media.removeEventListener("change", apply); window.removeEventListener("storage", apply); };
  }, []);
  function change(value: Theme) {
    setTheme(value);
    try { localStorage.setItem(key,value); } catch {}
    document.documentElement.dataset.theme=value === "system" ? matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : value;
  }
  return <div className="theme-control"><label htmlFor="site-theme"><span aria-hidden="true">◐</span><span className="sr-only">Color theme</span></label><select id="site-theme" value={theme} onChange={e=>change(e.target.value as Theme)} aria-label="Color theme"><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></div>;
}
