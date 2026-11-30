import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: "PULSE+ | Personal fitness tracking", template: "%s | PULSE+" },
  description:
    "PULSE+ brings your workouts, heart rate, sleep and nutrition into one place, with coaching that adapts to how your week actually went.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0A3DFF" },
    { media: "(prefers-color-scheme: dark)", color: "#041A5C" },
  ],
};

/** Applies the saved theme before first paint so there is no flash. */
const themeScript = `(function(){try{var d=document.documentElement,t=localStorage.getItem('pulse-theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark')}if(localStorage.getItem('pulse-pref:motion')==='"off"'){d.dataset.motion='off'}}catch(e){}})()`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
