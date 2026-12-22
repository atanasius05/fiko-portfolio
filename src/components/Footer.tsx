import { useEffect, useRef, type CSSProperties } from "react";
import { NavLink } from "react-router-dom";

import homeSvg from "../assets/home.svg";
import asteriskSvg from "../assets/asterisk.svg";
import bowtieSvg from "../assets/bowtie.svg";
import stairsSvg from "../assets/stairs.svg";
import heartSvg from "../assets/heart.svg";

/** Warna footer — ubah di sini kalau mau merah yang lain. */
const RED = "#dc4a43";
const CREAM = "#fbf3ea";
const INK = "#17181c";

const EMAIL = "atanasiusfiko05@gmail.com";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
  { label: "Resume (PDF)", href: "/resume.pdf" },
];

const navLinks = [
  { label: "Home", to: "/", icon: homeSvg },
  { label: "About", to: "/about", icon: asteriskSvg },
  { label: "Projects", to: "/projects", icon: bowtieSvg },
  { label: "Work", to: "/work", icon: stairsSvg },
  { label: "Contact", to: "/contact", icon: heartSvg },
];

/**
 * Animasi per-elemen yang digerakkan oleh CSS variable --p (0 → 1).
 * `start` = titik progress saat elemen mulai muncul. Tidak ada re-render React.
 */
const reveal = (start: number, y = 28): CSSProperties => {
  const t = `clamp(0, calc((var(--p) - ${start}) * 4), 1)`;
  return {
    opacity: t,
    transform: `translateY(calc((1 - ${t}) * ${y}px))`,
  };
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Footer global (dipasang di App.tsx).
 * Panel merah naik dari bawah saat di-scroll: awalnya sedikit menyempit dengan
 * sudut atas membulat, lalu melebar penuh (full-bleed) dan isinya muncul bertahap.
 */
export default function Footer() {
  const rootRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      el.style.setProperty("--p", "1");
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 saat footer baru menyentuh tepi bawah layar, 1 saat ~75% footer terlihat.
      const p = clamp01((vh - rect.top) / (rect.height * 0.75));
      el.style.setProperty("--p", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <footer
      ref={rootRef}
      className="relative z-10 mt-16 overflow-hidden"
      style={{ ["--p" as string]: 0 }}
    >
      {/* Panel merah: menyempit + membulat di awal, melebar penuh saat di-scroll */}
      <div
        className="flex min-h-[97svh] flex-col will-change-[margin,border-radius]"
        style={{
          backgroundColor: RED,
          color: CREAM,
          marginInline: "calc((1 - var(--p)) * 2.5vw)",
          borderTopLeftRadius: "calc((1 - var(--p)) * 40px)",
          borderTopRightRadius: "calc((1 - var(--p)) * 40px)",
        }}
      >
        <div className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col px-5 pb-8 pt-24 sm:px-8 sm:pt-28 lg:px-10">
          <p
            className="font-jetbrains text-[11px] font-medium uppercase tracking-[0.22em] opacity-80"
            style={reveal(0.1, 16)}
          >
            Get in touch
          </p>

          <h2
            className="mt-4 max-w-[12ch] text-[clamp(3.25rem,10vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em]"
            style={{ fontFamily: '"Bricolage Grotesque", sans-serif', ...reveal(0.2, 56) }}
          >
            Let&rsquo;s work together
          </h2>

          <p className="mt-6 max-w-md text-base leading-relaxed opacity-90" style={reveal(0.35)}>
            Have a project, an internship, or a design question? Send a message and
            I&rsquo;ll reply as soon as I can.
          </p>

          {/* Tombol email berbentuk pill */}
          <a
            href={`mailto:${EMAIL}`}
            className="group mt-8 inline-flex items-center gap-4 rounded-full py-2 pl-6 pr-2 text-sm font-bold transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            style={{ backgroundColor: INK, color: CREAM, ...reveal(0.45) }}
          >
            {EMAIL}
            <span
              className="grid size-9 place-items-center rounded-full transition-transform duration-300 group-hover:rotate-45"
              style={{ backgroundColor: RED }}
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>

          {/* Garis pemisah yang "menggambar" dari kiri ke kanan */}
          <div
            aria-hidden="true"
            className="mt-14 h-px origin-left"
            style={{
              backgroundColor: "rgba(251,243,234,0.35)",
              transform: "scaleX(clamp(0, calc((var(--p) - 0.5) * 4), 1))",
            }}
          />

          {/* Kolom info */}
          <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-4" style={reveal(0.55, 20)}>
            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Navigate</h3>
              <ul className="space-y-2">
                {navLinks.map((link) => (
                  <li key={link.label}>
                    <NavLink
                      to={link.to}
                      end={link.to === "/"}
                      className={({ isActive }) =>
                        `footer-link inline-flex items-center gap-2 text-sm font-semibold ${isActive ? "underline underline-offset-4" : ""}`
                      }
                    >
                      <span
                        aria-hidden="true"
                        className="inline-block size-4 bg-current"
                        style={{
                          WebkitMaskImage: `url(${link.icon})`,
                          maskImage: `url(${link.icon})`,
                          WebkitMaskRepeat: "no-repeat",
                          maskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                          maskPosition: "center",
                          WebkitMaskSize: "contain",
                          maskSize: "contain",
                        }}
                      />
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Connect</h3>
              <ul className="space-y-2">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="footer-link text-sm font-semibold">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Email</h3>
              <a href={`mailto:${EMAIL}`} className="footer-link break-all text-sm font-semibold">
                {EMAIL}
              </a>
            </div>

            <div>
              <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-70">Phone</h3>
              <a href="tel:+6282142201853" className="footer-link text-sm font-semibold">
                +62 821 4220 1853
              </a>
              <p className="mt-4 flex items-center gap-2 text-sm opacity-90">
                <span
                  className="size-2.5 animate-breathe rounded-full ring-2"
                  style={{ backgroundColor: CREAM, ["--tw-ring-color" as string]: "rgba(251,243,234,0.4)" }}
                />
                Available for work
              </p>
            </div>
          </div>

          {/* Baris bawah */}
          <div
            className="mt-auto flex flex-col items-start justify-between gap-4 border-t pt-6 text-xs sm:flex-row sm:items-center"
            style={{ borderColor: "rgba(251,243,234,0.35)", ...reveal(0.65, 14) }}
          >
            <p className="opacity-90">
              &copy; {year} Fiko &middot; Fullstack Developer &amp; UI/UX Designer
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="rounded-full border px-4 py-1.5 font-bold transition-colors duration-200 hover:bg-[#fbf3ea] hover:text-[#dc4a43] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{ borderColor: CREAM }}
            >
              Back to top &uarr;
            </button>
          </div>
        </div>
      </div>

      {/* Underline animasi untuk tautan footer */}
      <style>{`
        .footer-link { background: linear-gradient(currentColor, currentColor) 0 100% / 0 1.5px no-repeat; transition: background-size .3s ease; padding-bottom: 2px; }
        .footer-link:hover, .footer-link:focus-visible { background-size: 100% 1.5px; }
        @media (prefers-reduced-motion: reduce) { .footer-link { transition: none; } }
      `}</style>
    </footer>
  );
}