import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { Link, useLocation } from "react-router-dom";

import TechText from "../components/TechText";

/**
 * Halaman 404 — dipakai sebagai fallback untuk path yang tidak dikenal.
 *
 * Tampilan meniru wordmark nama "FIKO" di Home: wordmark canvas (TechText)
 * dengan font Flux, garis putus-putus merah, frame Figma + handle sudut, dan
 * label monospace. Frame memakai rasio tetap yang sama persis dengan frame
 * nama di Home (lebar = fontSize × 2.4, aspek 2.8) supaya ukuran & gaya
 * frame-nya konsisten.
 */

/** Ukuran font wordmark (px) dan batasnya — sama seperti nama di Home. */
const FONT_SIZE_DEFAULT = 280;
const FONT_SIZE_MIN = 96;
const FONT_SIZE_MAX = 520;

/**
 * Faktor fit internal TechText: lebar kontainer × 0.9 dan tinggi × 0.66.
 * Dipakai untuk menghitung ukuran maksimum agar teks tidak pernah diperkecil
 * diam-diam oleh TechText (fit harus tetap 1) sehingga frame selalu pas
 * membungkus tinta tulisan.
 */
const FIT_WIDTH = 0.9;
const FIT_HEIGHT = 0.66;
/** Sisakan sedikit ruang di dalam stage supaya frame tidak menyentuh tepi. */
const STAGE_MARGIN_W = FIT_WIDTH - 0.05;
const STAGE_MARGIN_H = FIT_HEIGHT - 0.02;

const FONT_WEIGHT = 600;
const FONT_FAMILY = '"Flux", sans-serif';
const LETTER_SPACING = -0.02;
/** Rasio tinta "404" (lebar & tinggi per px font) sebagai cadangan sebelum terukur. */
const INK_RATIO_W_FALLBACK = 1.47;
const INK_RATIO_H_FALLBACK = 0.7;

/**
 * Rasio frame — mengikuti frame nama "FIKO" di Home: lebar minimal
 * FRAME_W_RATIO × fontSize dengan aspek FRAME_ASPECT. Bila kotak tinta
 * tulisannya lebih lebar/tinggi daripada itu, frame ikut melebar memakai
 * padding relatif di bawah supaya tidak pernah lebih kecil dari tulisannya.
 */
const FRAME_W_RATIO = 2.4;
const FRAME_ASPECT = 2.8;
const FRAME_PAD_W = 0.15;
const FRAME_PAD_H = 0.2;

/** Ukuran frame (per px fontSize) yang diturunkan dari rasio tinta teks. */
const frameRatio = (inkRatioW: number, inkRatioH: number) => ({
  w: Math.max(inkRatioW * (1 + FRAME_PAD_W), FRAME_W_RATIO),
  h: Math.max(inkRatioH * (1 + FRAME_PAD_H), FRAME_W_RATIO / FRAME_ASPECT),
});

type Corner = "top-left" | "top-right" | "bottom-left" | "bottom-right";

const clampSize = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, Math.round(value)));

/**
 * Mengukur kotak tinta teks (tanpa padding/line-height) memakai canvas dengan
 * font & letter-spacing yang sama persis seperti yang dipakai TechText.
 * Diukur ulang setelah font Flux selesai dimuat agar hasilnya akurat.
 */
function useInk(text: string, fontSize: number) {
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [ink, setInk] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    let cancelled = false;

    const measure = () => {
      if (!ctxRef.current) {
        ctxRef.current = document.createElement("canvas").getContext("2d");
      }
      const ctx = ctxRef.current;
      if (!ctx) return;

      ctx.font = `${FONT_WEIGHT} ${fontSize}px ${FONT_FAMILY}`;
      ctx.textAlign = "left";
      ctx.textBaseline = "alphabetic";
      if ("letterSpacing" in ctx) ctx.letterSpacing = `${LETTER_SPACING * fontSize}px`;

      const metrics = ctx.measureText(text);
      const w = metrics.actualBoundingBoxLeft + metrics.actualBoundingBoxRight;
      const h = metrics.actualBoundingBoxAscent + metrics.actualBoundingBoxDescent;
      if (cancelled || !Number.isFinite(w) || !Number.isFinite(h)) return;
      setInk({ w: Math.ceil(w), h: Math.ceil(h) });
    };

    measure();

    // Ukuran tinta bisa berubah setelah font Flux benar-benar termuat.
    const fonts = document.fonts;
    if (fonts) {
      fonts.load(`${FONT_WEIGHT} ${fontSize}px ${FONT_FAMILY}`, text).then(
        () => {
          if (!cancelled) measure();
        },
        () => {},
      );
    }

    return () => {
      cancelled = true;
    };
  }, [text, fontSize]);

  return ink;
}

export default function NotFound() {
  const { pathname } = useLocation();

  // Ukuran yang diinginkan user (bisa melebihi ruang yang tersedia).
  const [requestedSize, setRequestedSize] = useState(FONT_SIZE_DEFAULT);
  // Tinta pada ukuran yang diminta -> dipakai menghitung rasio & batas maksimum.
  const requestedInk = useInk("404", requestedSize);

  // Ukuran area gambar wordmark (dipakai untuk membatasi resize).
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState({ w: 0, h: 0 });

  // Ukuran frame sebenarnya (px), untuk label "W × H".
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });

  const draggedRef = useRef(false);

  // Judul tab mengikuti halaman, dikembalikan lagi saat halaman ditinggalkan.
  useEffect(() => {
    const previous = document.title;
    document.title = "404 — Work With Fiko";
    return () => {
      document.title = previous;
    };
  }, []);

  useLayoutEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => setStage({ w: el.clientWidth, h: el.clientHeight });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Ukuran frame (yang mengikuti rasio) untuk label "W × H".
  useLayoutEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const update = () =>
      setFrameSize({ w: Math.round(el.offsetWidth), h: Math.round(el.offsetHeight) });
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Rasio tinta terhadap ukuran font (praktis konstan, ±1.47 × 0.70 untuk "404").
  const inkRatioW =
    requestedInk.w > 0 ? requestedInk.w / requestedSize : INK_RATIO_W_FALLBACK;
  const inkRatioH =
    requestedInk.h > 0 ? requestedInk.h / requestedSize : INK_RATIO_H_FALLBACK;

  /**
   * Batas atas ukuran: jangan sampai tinta melebihi stage (agar TechText selalu
   * menggambar pada `size` yang diminta / fit = 1) dan jangan sampai frame
   * (lebar = size × 2.4) jadi lebih lebar dari stage.
   */
  const maxSize =
    stage.w > 0 && stage.h > 0
      ? Math.max(
          FONT_SIZE_MIN,
          Math.min(
            FONT_SIZE_MAX,
            Math.floor(
              Math.min(
                stage.w / FRAME_W_RATIO,
                (stage.w * STAGE_MARGIN_W) / inkRatioW,
                (stage.h * STAGE_MARGIN_H) / inkRatioH,
              ),
            ),
          ),
        )
      : FONT_SIZE_MAX;

  // Ukuran efektif: permintaan user, dibatasi agar frame & teks tetap muat di stage.
  // Diturunkan (bukan di-clamp lewat effect) supaya tidak ada render berantai.
  const size = Math.min(requestedSize, maxSize);
  // Tinta pada ukuran efektif -> dipakai menghitung ukuran & rasio frame.
  const ink = useInk("404", size);
  const frame = frameRatio(
    ink.w > 0 && size > 0 ? ink.w / size : inkRatioW,
    ink.h > 0 && size > 0 ? ink.h / size : inkRatioH,
  );

  /**
   * Resize dari salah satu dari 4 sudut. Frame berada di tengah, jadi setiap
   * sisi tumbuh 2× dari gerakan sudut — dihitung dari rasio frame yang sama
   * seperti frame nama "FIKO" di Home.
   */
  const startResize = (corner: Corner, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation(); // jangan sampai ikut men-trigger drag huruf TechText

    const sx = corner.endsWith("right") ? 1 : -1;
    const sy = corner.startsWith("bottom") ? 1 : -1;
    const startX = event.clientX;
    const startY = event.clientY;
    const startSize = size;
    draggedRef.current = false;

    const ratio = frameRatio(inkRatioW, inkRatioH);

    const onMove = (e: globalThis.PointerEvent) => {
      if (Math.abs(e.clientX - startX) > 4 || Math.abs(e.clientY - startY) > 4) {
        draggedRef.current = true;
      }

      const dx = (e.clientX - startX) * sx;
      const dy = (e.clientY - startY) * sy;
      // Sisi frame tumbuh 2× dari gerakan sudut karena frame terpusat.
      const delta = (2 * dx) / ratio.w / 2 + (2 * dy) / ratio.h / 2;
      setRequestedSize(clampSize(startSize + delta, FONT_SIZE_MIN, maxSize));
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
    const step = corner.endsWith("right") ? 12 : -12;
    setRequestedSize(clampSize(size + step, FONT_SIZE_MIN, maxSize));
  };

  return (
    <section className="relative z-10 flex min-h-[calc(100svh-6rem)] w-full flex-col items-center justify-center overflow-hidden px-4 py-16 font-mono text-black">
      {/* Stage transparan tempat TechText menggambar; frame (rasio tetap,
          sama seperti di Home) diposisikan tepat di tengah area ini. */}
      <div
        ref={stageRef}
        className="relative h-[clamp(200px,42vh,440px)] w-full max-w-[920px] sm:h-[clamp(300px,50vh,500px)]"
      >
        <TechText
          text="404"
          fontFamily={FONT_FAMILY}
          fontWeight={FONT_WEIGHT}
          fontSize={size}
          letterSpacing={LETTER_SPACING}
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
          draggable={false}
        />

        {/* Frame: minimal serasio frame nama "FIKO" di Home, dan otomatis
            melebar bila tulisannya lebih lebar dari rasio itu. Selalu di
            tengah stage seperti TechText memusatkan teksnya. */}
        <div
          ref={frameRef}
          className="absolute left-1/2 top-1/2 border border-red-500/80"
          style={{
            width: frame.w * size,
            height: frame.h * size,
            transform: "translate(-50%, -50%)",
          }}
        >
          <span className="pointer-events-none absolute -top-6 left-0 bg-white/90 px-1 font-jetbrains text-[14px] font-medium text-red-600">
            error / 404
          </span>

          {/* Label ukuran ala Figma: "W × H", sama seperti frame nama di Home. */}
          <span className="pointer-events-none absolute left-1/2 top-full mt-3 -translate-x-1/2 whitespace-nowrap rounded-md bg-red-600 px-2.5 py-1 font-jetbrains text-[13px] font-medium tabular-nums text-white">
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
                aria-label={`${corner.replace("-", " ")} 404 size handle`}
                title="Click or drag to resize 404"
                className={`pointer-events-auto absolute size-3 touch-none border-2 border-red-500 bg-white shadow-[0_0_0_1px_white] before:absolute before:-inset-2 before:content-[''] ${positionClass}`}
                onPointerDown={(event) => startResize(corner, event)}
                onClick={() => clickResize(corner)}
              />
            );
          })}
        </div>
      </div>

      <div className="flex w-full max-w-md flex-col items-center gap-5 text-center">
        <p className="text-[15px] leading-relaxed text-neutral-600">
          Halaman{" "}
          <code className="break-all rounded bg-neutral-100 px-1.5 py-0.5 font-jetbrains text-[13px] text-neutral-900">
            {pathname}
          </code>{" "}
          tidak ditemukan. Mungkin sudah dipindahkan, atau memang tidak pernah ada.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
          <Link
            to="/"
            className="flex h-10 items-center gap-2 border border-black bg-white px-4 text-sm font-medium tracking-wide transition-colors duration-200 ease-out hover:bg-black hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 active:bg-neutral-800 active:text-white"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-4"
            >
              <path d="M19 12H5M11 18l-6-6 6-6" />
            </svg>
            back home
          </Link>

          <Link
            to="/projects"
            className="text-sm tracking-wide text-neutral-500 underline decoration-neutral-300 decoration-1 underline-offset-4 transition-colors hover:text-black hover:decoration-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-400"
          >
            see projects
          </Link>
        </div>
      </div>
    </section>
  );
}
