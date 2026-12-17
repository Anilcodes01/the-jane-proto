import type { Metadata } from "next";
import "./globals.css";
import "./themes.css";
import ThemeSwitcher from "./components/theme-switcher";

export const metadata: Metadata = {
  title: "The Jane Protocol — A different way of seeing",
  description: "Try an interactive observation lesson, then discover 100 illustrated protocols for observation, memory, conversation and practical mentalism. A 125-page digital workbook.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html: `(function(){try{var t=localStorage.getItem('jane-protocol-theme');document.documentElement.dataset.theme=t==='light'||t==='dark'?t:matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(e){document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}})()`}}/></head><body>{children}<ThemeSwitcher/></body></html>;
}
