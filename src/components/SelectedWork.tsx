import Folder from "./Folder";
import { projects } from "./projectData";

/**
 * Section "Selected Work" di bawah AboutIntro.
 * Layout dua kolom: header (kiri) + folder proyek (kanan).
 *
 * Tipografi:
 * - "explore my work"  → Gochi Hand
 * - "Selected work"    → Inter Tight
 * - "(05)"             → JetBrains Mono
 * - caption            → Inter Tight
 * - "PICK A CARD OR SCROLL" → JetBrains Mono
 * - "pick one →"       → Gochi Hand
 */

export default function SelectedWork() {
  return (
    <section className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center gap-[3.9rem] px-[1.3rem] py-[7.8rem] sm:px-[2.6rem] lg:flex-row lg:gap-[2.6rem] lg:px-[4.55rem]">
      {/* ---------------- KIRI: header ---------------- */}
      <div className="w-full max-w-[46.8rem] lg:flex-1">
        {/* "explore my work" — Gochi Hand, sedikit miring */}
        <p
          className="mb-[1.3rem] text-[2.44rem] text-neutral-700 sm:text-[2.93rem]"
          style={{
            fontFamily: '"Gochi Hand", cursive',
            transform: "rotate(-2deg)",
            display: "inline-block",
          }}
        >
          explore my work!
        </p>

        {/* "Selected work (05)" — Inter Tight besar + JetBrains merah */}
        <h2 className="text-[clamp(3.25rem,10.4vw,7.8rem)] font-black leading-[0.95] tracking-tight text-neutral-900">
          <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>Selected</span>
          <br />
          <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>work</span>{" "}
          <span
            className="align-top text-[0.45em] font-bold text-red-600"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            (07)
          </span>
        </h2>

        {/* Caption — Inter Tight */}
        <p
          className="mt-[1.95rem] max-w-[36.4rem] text-[1.3rem] leading-relaxed text-neutral-500 sm:text-[1.46rem]"
          style={{ fontFamily: '"Inter Tight", sans-serif' }}
        >
          This is a showcase of what happens when curiosity drives the process. Every
          project below is a working prototype, so go ahead and tap things.
        </p>

        {/* "— PICK A CARD OR SCROLL" — JetBrains Mono */}
        <div className="mt-[2.6rem] flex items-center gap-[0.98rem]">
          <span className="h-px w-[2.6rem] bg-neutral-900" />
          <span
            className="text-[0.98rem] font-semibold uppercase tracking-[0.2em] text-neutral-900 sm:text-[1.14rem]"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            pick a card or scroll
          </span>
        </div>
      </div>

      {/* ---------------- KANAN: folder proyek ---------------- */}
      <div className="relative flex w-full max-w-[41.6rem] flex-col items-center justify-center lg:flex-1">
        {/* "← pick one" — Gochi Hand, di atas folder agar tidak tumpang tindih */}
        <p
          className="z-40 mr-[1.3rem] self-end text-[1.95rem] text-neutral-800 sm:text-[2.44rem]"
          style={{
            fontFamily: '"Gochi Hand", cursive',
            transform: "rotate(-3deg)",
          }}
        >
          ← pick one
        </p>

        {/* Wrapper diberi ruang atas agar lembar dokumen yang menyebar tidak menabrak teks */}
        <div className="pt-[6.5rem]">
          <Folder
            items={projects}
            label="Project Works"
            color="#911616ff"
            mode="flap"
            variant="solid"
            layout="row"
            size={1.82}
            openOn="click"
            draggable
            zoomOnClick
            intro
          />
        </div>
      </div>
    </section>
  );
}
