import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

import Lanyard from "../components/Lanyard";
import TechText from "../components/TechText";
// import Lightfall from "../components/Lightfall";
import ResumeCard from "../components/ResumeCard";
import AvailabilitySkills from "../components/AvailabilitySkills";
import AboutIntro from "../components/AboutIntro";
import SelectedWork from "../components/SelectedWork";
import ProjectStackFolder from "../components/ProjectStackFolder";
import FrontFace from "../assets/Front.png";
import BackFace from "../assets/Back.png";
import StrapImage from "../assets/lanyard.png";

/**
 * Seberapa jauh jam, wordmark "FIKO" (beserta frame-nya), dan AvailabilitySkills
 * digeser ke ATAS. Satu nilai ini mengatur semuanya sekaligus; makin besar
 * makin naik (mis. "2rem" sedikit naik, "6rem" naik banyak, "0rem" = posisi lama).
 */
const HERO_LIFT = "4rem";

/** Ukuran font awal wordmark & batasnya. */
const DEFAULT_SIZE = 280;
const MIN_SIZE = 100;
const MAX_SIZE = 520;

/** Rasio frame: lebar = fontSize * FRAME_W_RATIO, tinggi = lebar / FRAME_ASPECT. */
const FRAME_W_RATIO = 2.4;
const FRAME_ASPECT = 2.8;

/** Tinggi frame (px) pada ukuran default. Dipakai sebagai titik acuan spacing. */
const DEFAULT_FRAME_H = (DEFAULT_SIZE * FRAME_W_RATIO) / FRAME_ASPECT;

/**
 * Jarak ekstra antara frame dan AvailabilitySkills supaya label ukuran
 * "W × H" tidak menimpanya. Makin besar makin jauh ke bawah.
 */
const LABEL_GAP = "3.5rem";

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const clampSize = (n: number) => Math.max(MIN_SIZE, Math.min(MAX_SIZE, Math.round(n)));

/** Ukuran awal sticker "2026" di hero & batasnya. */
const STICKER_DEFAULT = 120;
const STICKER_MIN = 72;
const STICKER_MAX = 240;

const clampStickerSize = (n: number) =>
  Math.max(STICKER_MIN, Math.min(STICKER_MAX, Math.round(n)));

/**
 * Format waktu ke zona Asia/Jakarta (WIB) menjadi "HH:MM:SS AM/PM".
 */
function jakartaTime(date: Date) {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  }).format(date);
}

/**
 * Jam realtime zona Jakarta. Diperbarui setiap detik.
 */
function Clock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <time className="font-jetbrains tabular-nums">
      {jakartaTime(now)}
    </time>
  );
}

/** Checklist kecil interaktif pada sudut kiri hero. */
function StickyTodoNote() {
  const [checkedItems, setCheckedItems] = useState([true, true, false]);
  const items = ["design this site", "coffee, 3rd cup", "work with you"];

  return (
    <aside
      aria-label="To-do checklist"
      className="pointer-events-auto absolute left-32 top-15 z-[70] w-[min(14rem,calc(100vw-2rem))] -rotate-3"
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-[38%] z-0 h-5 w-20 rotate-1 bg-white/55 shadow-sm"
      />
      <div
        className="relative z-10 px-4 pb-3 pt-4 shadow-[0_12px_20px_rgba(30,25,10,0.18)]"
        style={{
          backgroundColor: "#b91c1c",
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0, transparent 30px, rgba(255, 255, 255, 0.2) 31px)",
        }}
      >
        <h2
          className="mb-1 text-[25px] font-bold italic leading-7 text-white"
          style={{ fontFamily: '"Caveat", cursive' }}
        >
          to-do
        </h2>
        <ul className="space-y-0.5">
          {items.map((item, index) => (
            <li key={item}>
              <label className="flex min-h-[26px] cursor-pointer items-center gap-2">
                <input
                  type="checkbox"
                  checked={checkedItems[index]}
                  onChange={() =>
                    setCheckedItems((current) =>
                      current.map((checked, itemIndex) => (itemIndex === index ? !checked : checked)),
                    )
                  }
                  className="peer sr-only"
                />
                <span
                  aria-hidden="true"
                  className="grid size-[18px] shrink-0 place-items-center rounded-[4px] border-2 border-white/90 bg-white/10 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-white"
                >
                  <svg
                    viewBox="0 0 20 20"
                    fill="none"
                    className={`size-5 -rotate-6 text-white transition-opacity ${checkedItems[index] ? "opacity-100" : "opacity-0"
                      }`}
                  >
                    <path
                      d="m3 10 4.2 4.2L17 4.8"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="3"
                    />
                  </svg>
                </span>
                <span
                  className={`text-[21px] leading-none text-white ${checkedItems[index] ? "decoration-white decoration-2 line-through" : ""
                    }`}
                  style={{ fontFamily: '"Caveat", cursive' }}
                >
                  {item}
                </span>
              </label>
            </li>
          ))}
        </ul>
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 size-5 bg-[#7f1d1d]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
      </div>
    </aside>
  );
}

/**
 * Sticker "2026" di sudut kiri bawah hero.
 * Klik = fokus (frame merah + label + 4 handle ala Figma muncul), lalu sticker
 * bisa digeser lewat drag badannya dan dibesar-kecilkan lewat drag handle sudut.
 * Gaya frame/handle/labelnya mengikuti frame nama "FIKO" di halaman ini.
 */
function YearSticker() {
  const [size, setSize] = useState(STICKER_DEFAULT);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [focused, setFocused] = useState(false);
  const draggedRef = useRef(false);
  const boxRef = useRef<HTMLDivElement | null>(null);

  // Klik/tap di luar sticker -> lepas fokus.
  useEffect(() => {
    if (!focused) return;

    const onPointerDownOutside = (event: globalThis.PointerEvent) => {
      const box = boxRef.current;
      if (!box || !(event.target instanceof Node) || !box.contains(event.target)) {
        setFocused(false);
      }
    };

    window.addEventListener("pointerdown", onPointerDownOutside);
    return () => window.removeEventListener("pointerdown", onPointerDownOutside);
  }, [focused]);

  /** Drag badan sticker untuk menggesernya. */
  const startDrag = (event: PointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    setFocused(true);

    const startX = event.clientX;
    const startY = event.clientY;
    const startPos = pos;

    const onMove = (e: globalThis.PointerEvent) => {
      setPos({ x: startPos.x + (e.clientX - startX), y: startPos.y + (e.clientY - startY) });
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  /**
   * Resize dari salah satu dari 4 sudut. Sticker berpusat pada titik jangkarnya,
   * jadi tiap sisi tumbuh 2x dari gerakan sudut (sama seperti frame nama).
   */
  const startResize = (corner: Corner, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation(); // jangan sampai ikut men-trigger drag badan sticker

    const sx = corner.endsWith("right") ? 1 : -1;
    const sy = corner.startsWith("bottom") ? 1 : -1;
    const startX = event.clientX;
    const startY = event.clientY;
    const startSize = size;
    draggedRef.current = false;

    const onMove = (e: globalThis.PointerEvent) => {
      if (Math.abs(e.clientX - startX) > 4 || Math.abs(e.clientY - startY) > 4) {
        draggedRef.current = true;
      }

      const dx = (e.clientX - startX) * sx;
      const dy = (e.clientY - startY) * sy;
      // sisi = size, dan lebar = tinggi, jadi delta ukuran = dx + dy
      setSize(clampStickerSize(startSize + dx + dy));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  // Klik handle tanpa drag: sudut kanan = besar, sudut kiri = kecil
  const clickResize = (corner: Corner) => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    setSize((current) => clampStickerSize(current + (corner.endsWith("right") ? 12 : -12)));
  };

  return (
    <div
      ref={boxRef}
      // Canvas Lanyard menutupi seluruh hero, jadi drag sticker harus dikecualikan.
      data-lanyard-ignore
      className={`pointer-events-auto absolute bottom-[10rem] left-[10rem] z-[65] touch-none select-none border ${focused ? "border-red-500/80" : "border-transparent"
        }`}
      style={{
        width: size,
        height: size,
        // Berpusat pada titik jangkar supaya saat ukurannya berubah ia tetap di tempat.
        transform: `translate(-50%, 50%) translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
      onPointerDown={startDrag}
    >
      {/* Badan sticker */}
      <div
        className="absolute inset-0 grid cursor-move place-items-center overflow-hidden border-2 border-black bg-[#dc2626] shadow-[6px_6px_0_0_#000]"
        // Nilai `cursor` inline dibaca CustomCursor -> pill menampilkan "DRAG".
        style={{ cursor: "move" }}
      >
        <span
          className="font-jetbrains font-black leading-none text-white"
          style={{ fontSize: size * 0.32, letterSpacing: "-0.04em" }}
        >
          2026
        </span>
        {/* Sudut terlipat, senada dengan catatan to-do di kiri atas */}
        <span
          aria-hidden="true"
          className="absolute bottom-0 right-0 size-[22%] bg-[#7f1d1d]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%)" }}
        />
      </div>

      {/* Label + handle sudut, hanya saat sticker difokuskan */}
      {focused && (
        <>
          <span className="pointer-events-none absolute -top-6 left-0 bg-white/90 px-1 font-jetbrains text-[14px] font-medium text-red-600">
            2026 sticker
          </span>

          <span className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-red-600 px-2.5 py-1 font-jetbrains text-[13px] font-medium tabular-nums text-white">
            {Math.round(size)} × {Math.round(size)}
          </span>

          {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((corner) => {
            const positionClass = {
              "top-left": "-left-1.5 -top-1.5",
              "top-right": "-right-1.5 -top-1.5",
              "bottom-left": "-bottom-1.5 -left-1.5",
              "bottom-right": "-bottom-1.5 -right-1.5",
            }[corner];

            return (
              <button
                key={corner}
                type="button"
                aria-label={`${corner.replace("-", " ")} sticker size handle`}
                title="Click or drag to resize sticker"
                data-name-resize-handle
                className={`pointer-events-auto absolute size-3 touch-none border-2 border-red-500 bg-white shadow-[0_0_0_1px_white] before:absolute before:-inset-2 before:content-[''] ${positionClass}`}
                onPointerDown={(event) => startResize(corner, event)}
                onClick={() => clickResize(corner)}
              />
            );
          })}
        </>
      )}
    </div>
  );
}

type SocialMenuIconName = "instagram" | "linkedin" | "gmail" | "resume";

function SocialMenuIcon({ name }: { name: SocialMenuIconName }) {
  const shared = {
    "aria-hidden": true as const,
    className: "size-[18px] shrink-0",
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

/** Menu sosial khusus Home: kotak (boxy), masuk/keluar beranimasi, highlight geser saat hover. */
function HomeSocialBar() {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false); // untuk animasi masuk saat halaman dibuka
  const [active, setActive] = useState<number | null>(null); // item yang sedang di-hover/fokus
  const [indicator, setIndicator] = useState({ left: 0, width: 0 });
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const items: {
    label: string;
    href: string;
    icon: SocialMenuIconName;
  }[] = [
      { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
      { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
      { label: "Gmail", href: "mailto:atanasiusfiko05@gmail.com", icon: "gmail" },
      // { label: "Resume", href: "/resume.pdf", icon: "resume" },
    ];

  // Animasi masuk saat pertama kali tampil
  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  // Sembunyi saat digulir, muncul lagi saat kembali ke atas
  useEffect(() => {
    const updateVisibility = () => setHidden(window.scrollY > 48);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  /**
   * Geser blok highlight ke item yang di-hover.
   * Posisi dihitung dari rect relatif terhadap kotak bar (bukan `offsetLeft`,
   * yang diukur terhadap wrapper per-item sehingga selalu mendekati 0 dan
   * membuat highlight menutupi item yang salah -> teks jadi tak terbaca).
   */
  const highlight = (index: number) => {
    const el = itemRefs.current[index];
    const box = boxRef.current;
    if (!el || !box) return;
    const elRect = el.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    setIndicator({
      // `left` absolut diukur dari tepi padding-box, jadi border bar dikurangi.
      left: elRect.left - boxRect.left - box.clientLeft,
      width: elRect.width,
    });
    setActive(index);
  };

  const visible = mounted && !hidden;

  return (
    <nav
      aria-label="Social links"
      aria-hidden={hidden}
      inert={hidden}
      // Ubah `top-[5.5rem]` untuk menggeser posisi bar naik/turun
      className={`fixed left-1/2 top-[8.5rem] z-[80] -translate-x-1/2 transition-[transform,opacity,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-10 scale-95 opacity-0"
        }`}
    >
      <div
        ref={boxRef}
        className="relative flex items-stretch border-2 border-black bg-white shadow-[4px_4px_0_0_#000] transition-shadow duration-300 hover:shadow-[6px_6px_0_0_#b91c1c]"
        onMouseLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
      >
        {/* Handle sudut ala frame Figma, senada dengan frame nama */}
        {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map(
          (pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute z-20 size-2 border border-red-500 bg-white ${pos}`}
            />
          ),
        )}

        {/* Blok highlight yang menggeser ke item yang di-hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-0 bg-red-400 transition-[left,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-red-500 motion-reduce:transition-none"
          style={{
            left: indicator.left,
            width: indicator.width,
            opacity: active === null ? 0 : 1,
          }}
        />

        {items.map((item, index) => {
          const isEmail = item.icon === "gmail";
          const isActive = active === index;

          return (
            // Wrapper ini khusus animasi masuk/keluar (muncul berurutan / stagger)
            <div
              key={item.label}
              className={`relative z-10 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${visible ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0"
                } ${index < items.length - 1 ? "border-r border-black/15" : ""}`}
              style={{ transitionDelay: visible ? `${180 + index * 70}ms` : "0ms" }}
            >
              <a
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                href={item.href}
                target={isEmail ? undefined : "_blank"}
                rel={isEmail ? undefined : "noreferrer"}
                aria-label={item.label}
                onMouseEnter={() => highlight(index)}
                onFocus={() => highlight(index)}
                className={`flex h-11 items-center gap-2 px-4 font-jetbrains text-[11px] font-semibold uppercase tracking-[0.08em] transition-[color,transform] duration-300 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-red-500 sm:px-5 ${isActive ? "text-white" : "text-neutral-900"
                  }`}
              >
                <span
                  className={`inline-flex transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${isActive ? "-rotate-12 scale-125" : "rotate-0 scale-100"
                    }`}
                >
                  <SocialMenuIcon name={item.icon} />
                </span>
                <span
                  className={`transition-transform duration-300 ${isActive ? "translate-x-0.5" : "translate-x-0"
                    }`}
                >
                  {item.label}
                </span>
              </a>
            </div>
          );
        })}
      </div>
    </nav>
  );
}

/**
 * Halaman HOME — titik awal portofolio (route "/").
 * Menampilkan jam WIB (atas), wordmark "Portfolio" beranimasi (TechText),
 * dan komponen Lanyard (kartu ID menggantung).
 */
export default function Home() {
  const [nameFontSize, setNameFontSize] = useState(DEFAULT_SIZE);
  const draggedRef = useRef(false);

  // Ukuran frame yang sebenarnya (px), untuk label "W × H"
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const update = () =>
      setFrameSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) });
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  /**
   * Resize dari salah satu dari 4 sudut. Frame berada di tengah, jadi
   * setiap sisi tumbuh 2x dari gerakan sudut. Sumbu X dan Y keduanya dipakai.
   */
  const startResize = (corner: Corner, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

    const sx = corner.endsWith("right") ? 1 : -1;
    const sy = corner.startsWith("bottom") ? 1 : -1;
    const startX = event.clientX;
    const startY = event.clientY;
    const startSize = nameFontSize;
    draggedRef.current = false;

    const onMove = (e: globalThis.PointerEvent) => {
      const dx = (e.clientX - startX) * sx;
      const dy = (e.clientY - startY) * sy;

      if (Math.abs(e.clientX - startX) > 4 || Math.abs(e.clientY - startY) > 4) {
        draggedRef.current = true;
      }

      // lebar = size * 2.4  -> deltaSize dari X = 2*dx / 2.4
      // tinggi = lebar / 2.8 -> deltaSize dari Y = 2*dy * 2.8 / 2.4
      const fromX = (2 * dx) / FRAME_W_RATIO;
      const fromY = (2 * dy * FRAME_ASPECT) / FRAME_W_RATIO;
      setNameFontSize(clampSize(startSize + (fromX + fromY) / 2));
    };

    const onUp = () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
  };

  // Klik biasa (tanpa drag): sudut kanan = besar, sudut kiri = kecil
  const clickResize = (corner: Corner) => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    setNameFontSize((size) => clampSize(size + (corner.endsWith("right") ? 20 : -20)));
  };

  return (
    <>
      <HomeSocialBar />

      {/* Latar "bintang jatuh" (Lightfall) FIXED menutupi seluruh halaman,
          sehingga tetap terlihat saat scroll ke section "about me" di bawah.
          `pointer-events-none` supaya tidak menghalangi interaksi kartu/teks. */}
      <div className="pointer-events-none fixed inset-0 z-0">
        {/* <Lightfall
          colors={["#330303ff", "#000000ff", "#631414ff"]}
          backgroundColor="#ffffffff"
          speed={0.35}
          streakCount={2}
          streakWidth={1}
          streakLength={2.2}
          twinkle={0.6}
          density={0.5}
          zoom={3.4}
          backgroundGlow={0.05}
          headGlow={0.6}
          depth={0.6}
          bloom={0.5}
          mouseInteraction
          holdToWarp
          intro
        /> */}
      </div>

      {/* Variabel CSS:
          --hero-lift      : jarak angkat dasar (dibaca wordmark & frame)
          --hero-lift-base : salinan HERO_LIFT agar bisa dipakai ulang di bawah
          --frame-w/-h     : ukuran frame saat ini, dipakai jam & AvailabilitySkills
                             supaya jaraknya ikut menyesuaikan saat frame diubah. */}
      <section
        className="relative z-10 h-[calc(100svh-6rem)] w-full overflow-hidden font-mono text-black"
        style={
          {
            "--hero-lift": HERO_LIFT,
            "--hero-lift-base": HERO_LIFT,
            "--frame-w": `min(${nameFontSize * FRAME_W_RATIO}px, 86vw)`,
            "--frame-h": `calc(var(--frame-w) / ${FRAME_ASPECT})`,
          } as CSSProperties
        }
      >
        <div className="hidden lg:block">
          <StickyTodoNote />
        </div>

        {/* Sticker "2026" di sudut kiri bawah: klik untuk fokus, drag untuk geser,
            handle sudut untuk membesar/mengecilkan. Disembunyikan di mobile. */}
        <div className="hidden lg:block">
          <YearSticker />
        </div>

        {/* Jam realtime rata tengah. Posisinya mengikuti tepi ATAS frame,
            jadi naik saat frame membesar dan turun saat mengecil. */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(50%-var(--hero-lift)-var(--frame-h)/2-3.5rem)] z-30 text-center text-gray-800 text-[20px]">
          <Clock />
        </div>

        {/* Kartu ID menggantung di kanan. Diletakkan DI ATAS wordmark (z-20) agar
            kartu selalu bisa di-drag (prioritas kartu). Interaksi huruf "Portfolio"
            tetap berjalan karena TechText memasang listener-nya di window. */}
        <Lanyard
          className="z-20 hidden lg:block"
          frontImage={FrontFace}
          backImage={BackFace}
          anchor="right"
          metal="silver"
          finish="glossy"
          size={0.35}
          strapLength={0.3}
          strapWidth={1.2}
          strapImage={StrapImage}
        />

        {/* Wordmark "FIKO" beranimasi (font Flux).
            `pointer-events-none` supaya tidak menghalangi drag kartu Lanyard.
            Kotaknya digeser naik sebesar --hero-lift dengan ukuran tetap sama
            (top negatif + bottom positif dengan nilai yang sama). */}
        <div className="pointer-events-none absolute inset-x-0 top-[calc(var(--hero-lift)*-1)] bottom-[var(--hero-lift)] z-10">
          <TechText
            text="FIKO"
            fontFamily='"Flux", sans-serif'
            fontWeight={600}
            fontSize={nameFontSize}
            letterSpacing={-0.02}
            align="center"
            reveal="letter"
            dashLength={2}
            dashGap={2}
            specks={32}
            intro="assemble"
            introDuration={2}
            clickKick
            guides={false}
            accentColor="#f87171"
            draggable
          />
        </div>

        {/* Frame + label ukuran + 4 handle sudut.
            z-[60] supaya berada di atas jam (z-30) dan elemen lain,
            sehingga keempat handle bisa diklik. */}
        <div
          ref={frameRef}
          className="pointer-events-none absolute left-1/2 top-[calc(50%-var(--hero-lift))] z-[60] -translate-x-1/2 -translate-y-1/2 border border-red-500/80"
          style={{ width: "var(--frame-w)", aspectRatio: `${FRAME_ASPECT} / 1` }}
        >
          <span className="absolute -top-6 left-0 bg-white/90 px-1 font-jetbrains text-[14px] font-medium text-red-600">
            my name is
          </span>

          {/* Label ukuran ala Figma: "W × H" */}
          <span className="absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-red-600 px-2.5 py-1 font-jetbrains text-[13px] font-medium tabular-nums text-white">
            {frameSize.w} × {frameSize.h}
          </span>

          {(["top-left", "top-right", "bottom-left", "bottom-right"] as const).map((corner) => {
            const positionClass = {
              "top-left": "-left-1.5 -top-1.5",
              "top-right": "-right-1.5 -top-1.5",
              "bottom-left": "-bottom-1.5 -left-1.5",
              "bottom-right": "-bottom-1.5 -right-1.5",
            }[corner];

            return (
              <button
                key={corner}
                type="button"
                aria-label={`${corner.replace("-", " ")} name size handle`}
                title="Click or drag to resize name"
                data-name-resize-handle
                // before:-inset-2 = area klik transparan 8px lebih luas ke semua arah
                className={`pointer-events-auto absolute size-3 touch-none border-2 border-red-500 bg-white shadow-[0_0_0_1px_white] before:absolute before:-inset-2 before:content-[''] ${positionClass}`}
                onPointerDown={(event) => startResize(corner, event)}
                onClick={() => clickResize(corner)}
              />
            );
          })}
        </div>

        {/* AvailabilitySkills ikut turun/naik mengikuti tinggi frame.
            `display: contents` tidak mengubah layout; hanya meng-override
            --hero-lift untuk anak-anaknya. Saat frame setinggi default,
            hasilnya sama persis dengan posisi lama. */}
        <div
          className="contents"
          style={
            {
              "--hero-lift": `calc(var(--hero-lift-base) - (var(--frame-h) - ${DEFAULT_FRAME_H}px) / 2 - ${LABEL_GAP})`,
            } as CSSProperties
          }
        >
          <AvailabilitySkills />
        </div>
        <ResumeCard />
      </section>

      {/* Section "about me" di bawah hero opening */}
      <AboutIntro />

      {/* Section "Selected Work" — header kiri + fan kartu kanan */}
      <SelectedWork />

      {/* Showcase proyek bertab, terhubung dengan katalog Selected Work */}
      <ProjectStackFolder />
    </>
  );
}
