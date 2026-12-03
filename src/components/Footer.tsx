import { NavLink } from "react-router-dom";

import homeSvg from "../assets/home.svg";
import asteriskSvg from "../assets/asterisk.svg";
import bowtieSvg from "../assets/bowtie.svg";
import stairsSvg from "../assets/stairs.svg";
import heartSvg from "../assets/heart.svg";

/** Tautan sosial — sama seperti di Home social bar agar konsisten. */
const socials = [
  { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" as const },
  { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" as const },
  { label: "Gmail", href: "mailto:atanasiusfiko05@gmail.com", icon: "gmail" as const },
  { label: "Resume", href: "/resume.pdf", icon: "resume" as const },
];

/** Tautan navigasi utama — selaras dengan Navbar. */
const navLinks = [
  { label: "HOME", to: "/", icon: homeSvg },
  { label: "ABOUT", to: "/about", icon: asteriskSvg },
  { label: "PROJECTS", to: "/projects", icon: bowtieSvg },
  { label: "WORK", to: "/work", icon: stairsSvg },
  { label: "CONTACT", to: "/contact", icon: heartSvg },
];

function SocialIcon({ name }: { name: "instagram" | "linkedin" | "gmail" | "resume" }) {
  const shared = {
    "aria-hidden": true as const,
    className: "size-[16px] shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };

  if (name === "instagram") {
    return (
      <svg {...shared}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.6" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "linkedin") {
    return (
      <svg {...shared}>
        <path d="M5 9v10M5 5.2v.1M10 19v-5.2a3 3 0 0 1 6 0V19M10 10v9" />
        <circle cx="5" cy="5.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "gmail") {
    return (
      <svg {...shared}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" stroke="#b91c1c" strokeWidth="2.2" />
      </svg>
    );
  }

  return (
    <svg {...shared}>
      <path d="M6 3.5h8l4 4V20.5H6z" />
      <path d="M14 3.5v4h4M9 12h6M9 15h6" />
    </svg>
  );
}

/**
 * Footer global yang muncul di SEMUA halaman (dipasang di App.tsx).
 * Berisi: navigasi utama, tautan sosial, kontak singkat, dan copyright.
 * Desain brutalist konsisten dengan tema situs (border hitam, aksen merah).
 */
export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 mt-10 border-t-2 border-black bg-white font-mono text-black">
      {/* Stripe merah tipis di atas border hitam seperti elemen dekoratif */}
      <div aria-hidden="true" className="h-[3px] w-full bg-[#ff6767]" />

      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 lg:px-10">
        {/* Baris atas: kiri = wordmark & tagline, kanan = tombol kontak */}
        <div className="flex flex-col gap-8 border-b border-neutral-200 pb-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md">
            <div
              className="text-4xl font-black tracking-tight text-black"
              style={{ fontFamily: '"Bricolage Grotesque", sans-serif' }}
            >
              WORK<span className="text-[#bf1e1e]"> WITH</span> FIKO<span className="text-[#bf1e1e]">.</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-neutral-600">
              Fullstack Developer &amp; UI/UX Designer crafting clear, tidy, and
              useful interfaces.
            </p>
          
          </div>

          <NavLink
            to="/contact"
            className="inline-flex h-11 w-fit items-center gap-2 self-start border-2 border-black bg-[#ff6767] px-5 font-jetbrains text-xs font-bold uppercase tracking-[0.12em] text-black shadow-[3px_3px_0_#000] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ff8585] hover:shadow-[5px_5px_0_#000] active:translate-y-0 active:shadow-[1px_1px_0_#000]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="size-4"
            >
              <path
                d="M12 21s-7-4.5-9.5-9.5C.5 7 3 3 7 3c2 0 3.5 1 5 2.5C13.5 4 15 3 17 3c4 0 6.5 4 4.5 8.5C19 16.5 12 21 12 21z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            Work with me
          </NavLink>
        </div>

        {/* Baris tengah: 3 kolom — navigasi, sosial, kontak */}
        <div className="grid gap-8 py-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Navigasi */}
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Navigate
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <NavLink
                    to={link.to}
                    end={link.to === "/"}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-2 text-sm transition-colors ${
                        isActive ? "text-[#bf1e1e]" : "text-neutral-700 hover:text-[#bf1e1e]"
                      }`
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

          {/* Sosial */}
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Connect
            </h3>
            <ul className="space-y-2">
              {socials.map((social) => {
                const isEmail = social.icon === "gmail";
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isEmail ? undefined : "_blank"}
                      rel={isEmail ? undefined : "noreferrer"}
                      className="inline-flex items-center gap-2 text-sm text-neutral-700 transition-colors hover:text-[#bf1e1e]"
                    >
                      <SocialIcon name={social.icon} />
                      {social.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
              Contact
            </h3>
            <ul className="space-y-2 text-sm text-neutral-700">
              <li>
                <a
                  href="mailto:atanasiusfiko05@gmail.com"
                  className="transition-colors hover:text-[#bf1e1e]"
                >
                  atanasiusfiko05@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+6282142201853" className="transition-colors hover:text-[#bf1e1e]">
                  +62 821 4220 1853
                </a>
              </li>
              <li className="flex items-center gap-2 pt-1 text-neutral-500">
                <span className="size-2.5 animate-breathe rounded-full bg-[#bf1e1e] ring-2 ring-[#fecaca]" />
                Available for work
              </li>
            </ul>
          </div>
        </div>

        {/* Baris bawah: copyright */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-neutral-200 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {year} Fiko. All rights reserved.</p>
          <p className="font-jetbrains tracking-[0.1em]">
            Creative Portfolio <span className="text-[#bf1e1e]">♥</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
