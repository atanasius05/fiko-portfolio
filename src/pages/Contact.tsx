import { useLayoutEffect, useRef, useState, type PointerEvent } from "react";

import SocialBar from "../components/SocialBar";
import TechText from "../components/TechText";

/**
 * Halaman CONTACT — kanal kontak (route "/contact").
 * Style title "CONTACT" dan frame mengikuti wordmark nama "FIKO" di Home:
 * TechText (font Flux beranimasi) dengan frame merah + handle merah, memakai
 * rasio frame yang sama persis (lebar = fontSize × 2.4, aspek 2.8).
 */

/** Ukuran font wordmark (px) dan batasnya — sama seperti 404. */
const FONT_SIZE_DEFAULT = 280;
const FONT_SIZE_MIN = 96;
const FONT_SIZE_MAX = 520;

/** Faktor fit internal TechText (sama seperti 404). */
const FIT_WIDTH = 0.9;
const FIT_HEIGHT = 0.66;
const STAGE_MARGIN_W = FIT_WIDTH - 0.05;
const STAGE_MARGIN_H = FIT_HEIGHT - 0.02;

const FONT_WEIGHT = 600;
const FONT_FAMILY = '"Flux", sans-serif';
const LETTER_SPACING = -0.02;
const INK_RATIO_W_FALLBACK = 1.6;
const INK_RATIO_H_FALLBACK = 0.7;

/**
 * Rasio frame — mengikuti frame nama "FIKO" di Home: lebar minimal
 * FRAME_W_RATIO × fontSize dengan aspek FRAME_ASPECT. Bila kotak tinta
 * tulisannya lebih lebar/tinggi daripada itu (mis. "CONTACT"), frame ikut
 * melebar memakai padding relatif di bawah supaya tidak pernah lebih kecil
 * dari tulisannya.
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
 * Mengukur kotak tinta teks (sama seperti di halaman 404) agar frame
 * bisa "hug content" mengikuti ukuran tulisan "CONTACT".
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

export default function Contact() {
  const [step, setStep] = useState<1 | 2>(1);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // --- State untuk TechText "CONTACT" (sama mekanismenya dengan 404) ---
  const [requestedSize, setRequestedSize] = useState(FONT_SIZE_DEFAULT);
  const requestedInk = useInk("CONTACT", requestedSize);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const draggedRef = useRef(false);

  // Ukuran frame sebenarnya (px), untuk label "W × H".
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [frameSize, setFrameSize] = useState({ w: 0, h: 0 });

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

  const inkRatioW =
    requestedInk.w > 0 ? requestedInk.w / requestedSize : INK_RATIO_W_FALLBACK;
  const inkRatioH =
    requestedInk.h > 0 ? requestedInk.h / requestedSize : INK_RATIO_H_FALLBACK;

  // Batas ukuran: teks tidak boleh diperkecil diam-diam oleh TechText dan
  // frame (lebar = size × 2.4) tidak boleh lebih lebar dari stage.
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

  const size = Math.min(requestedSize, maxSize);
  // Tinta pada ukuran efektif -> dipakai menghitung ukuran & rasio frame.
  const ink = useInk("CONTACT", size);
  const frame = frameRatio(
    ink.w > 0 && size > 0 ? ink.w / size : inkRatioW,
    ink.h > 0 && size > 0 ? ink.h / size : inkRatioH,
  );

  const startResize = (corner: Corner, event: PointerEvent<HTMLButtonElement>) => {
    event.preventDefault();
    event.stopPropagation();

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

  const clickResize = (corner: Corner) => {
    if (draggedRef.current) {
      draggedRef.current = false;
      return;
    }
    const stepPx = corner.endsWith("right") ? 12 : -12;
    setRequestedSize(clampSize(size + stepPx, FONT_SIZE_MIN, maxSize));
  };

  const goNext = () => setStep(2);
  const goBack = () => setStep(1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="relative z-10 h-[calc(100svh-6rem)] w-full overflow-hidden px-4 py-4 text-black sm:px-8">
      {/* Social menu — sama seperti di Home, tapi selalu tampil (tanpa scroll hide) */}
      <SocialBar hideOnScroll={false} />

      {/* ---------------- Konten utama (rata tengah) ---------------- */}
      <div className="relative mx-auto flex h-full max-w-3xl flex-col items-center justify-center">
        {/* Subtitle "leave me a note" — Just Me Again Down Here */}
        <p
          className="mb-1 text-4xl text-neutral-700 sm:text-4xl"
          style={{ fontFamily: '"Just Me Again Down Here", cursive' }}
        >
          leave me a note
        </p>

        {/* Stage untuk TechText "CONTACT" + frame merah (sama seperti 404) */}
        <div
          ref={stageRef}
          className="relative h-[clamp(110px,20vh,180px)] w-full max-w-[820px] sm:h-[clamp(130px,24vh,210px)]"
        >
          <TechText
            text="CONTACT"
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

          {/* Frame merah: minimal serasio frame nama "FIKO" di Home, dan
              otomatis melebar bila tulisannya lebih lebar dari rasio itu. */}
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
              say hi / contact
            </span>

            {/* Label ukuran ala Figma */}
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
                  aria-label={`${corner.replace("-", " ")} contact size handle`}
                  title="Click or drag to resize"
                  className={`pointer-events-auto absolute size-3 touch-none border-2 border-red-500 bg-white shadow-[0_0_0_1px_white] before:absolute before:-inset-2 before:content-[''] ${positionClass}`}
                  onPointerDown={(event) => startResize(corner, event)}
                  onClick={() => clickResize(corner)}
                />
              );
            })}
          </div>
        </div>

        {/* ---------------- Form / Notepad ---------------- */}
        {submitted ? (
          /* Pesan sukses */
          <div className="mt-10 w-full max-w-lg rounded-sm border border-red-300 bg-red-100 px-6 py-6 text-center shadow-[6px_6px_0_0_rgba(0,0,0,0.1)]">
            <p
              className="text-2xl text-neutral-800"
              style={{ fontFamily: '"Just Me Again Down Here", cursive' }}
            >
              thanks! your note is on its way 🎉
            </p>
            <p className="mt-2 text-xs text-neutral-700">
              I&apos;ll get back to you soon.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setStep(1);
                setMessage("");
                setEmail("");
              }}
              className="mt-5 border-2 border-red-600 bg-red-600 px-4 py-2 font-jetbrains text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-red-700"
            >
              send another
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 w-full max-w-lg">
            {step === 1 ? (
              /* Step 1: Pesan / ide */
              <div className="relative">
                {/* Notepad merah */}
                <div
                  className="rounded-sm bg-red-200 px-6 pb-12 pt-5"
                  style={{ boxShadow: "6px 6px 0 0 rgba(0,0,0,0.1)" }}
                >
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block font-mono text-lg font-bold uppercase tracking-[0.1em] text-black sm:text-2xl"
                  >
                    WHAT&apos;S ON YOUR MIND?
                  </label>

                  <textarea
                    id="contact-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me a story, or project idea..."
                    rows={3}
                    className="w-full resize-none border-0 bg-transparent py-1 font-jetbrains text-lg leading-relaxed text-neutral-800 placeholder:text-neutral-500 focus:outline-none sm:text-2xl"
                  />
                </div>

                {/* Tombol NEXT (1/2) */}
                <button
                  type="button"
                  onClick={goNext}
                  className="absolute -bottom-5 left-2 z-10 border-2 border-red-600 bg-red-600 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-0 sm:text-sm"
                >
                  NEXT (1/2)
                </button>
              </div>
            ) : (
              /* Step 2: Email */
              <div className="relative">
                {/* Notepad merah */}
                <div
                  className="rounded-sm bg-red-200 px-6 pb-12 pt-5"
                  style={{ boxShadow: "6px 6px 0 0 rgba(0,0,0,0.1)" }}
                >
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono text-lg font-bold uppercase tracking-[0.1em] text-black sm:text-2xl"
                  >
                    WHERE TO FIND YOU?
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="hello@yourmail.com"
                    className="w-full border-0 bg-transparent py-1 font-jetbrains text-lg text-neutral-800 placeholder:text-neutral-500 focus:outline-none sm:text-2xl"
                  />
                </div>

                {/* Tombol aksi step 2 */}
                <div className="absolute -bottom-5 left-0 right-0 flex items-end justify-between px-2">
                  <button
                    type="button"
                    onClick={goBack}
                    className="flex items-center gap-2 border-2 border-red-600 bg-white px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-red-600 transition-colors hover:bg-red-50 sm:text-sm"
                  >
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M19 12H5M12 19l-7-7 7-7" />
                    </svg>
                    PREVIOUS
                  </button>
                  <button
                    type="submit"
                    className="border-2 border-red-600 bg-red-600 px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-white transition-transform hover:-translate-y-0.5 hover:bg-red-700 active:translate-y-0 sm:text-sm"
                  >
                    POST THIS NOTE
                  </button>
                </div>
              </div>
            )}
          </form>
        )}

        {/* ---------------- "I'm available for new projects!" dengan panah ---------------- */}
        <div className="mt-6 flex items-center gap-2">
          <p
            className="text-4xl text-neutral-800 sm:text-4xl"
            style={{ fontFamily: '"Just Me Again Down Here", cursive' }}
          >
            I&apos;m available for new projects!
          </p>
        </div>

      </div>

    </section>
  );
}
