import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import Folder from "../components/Folder";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../components/projectData";
import "../components/ProjectStackFolder.css";

/**
 * Halaman PROJECTS — arsip lengkap proyek (route "/projects").
 *
 * Layout:
 * 1. Header "All work" dua kolom (heading kiri + folder interaktif kanan),
 *    gaya mirip SelectedWork tapi wording berbeda.
 * 2. Grid 2 kolom berisi kartu proyek (sama seperti ProjectStackFolder,
 *    tapi tidak ditumpuk — ditampilkan berdampingan).
 */
export default function Projects() {
  const [zoomed, setZoomed] = useState<string | null>(null);
  const zoomedRef = useRef<HTMLElement | null>(null);

  // Escape atau klik di luar gambar menutup zoom.
  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomed(null);
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!zoomedRef.current?.contains(event.target as Node)) setZoomed(null);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [zoomed]);

  return (
    <div className="relative z-10 w-full">
      {/* ---------------- HEADER "ALL WORK" ---------------- */}
      <section className="flex min-h-[90svh] w-full flex-col items-center justify-center gap-12 px-4 py-24 sm:px-8 lg:flex-row lg:gap-8 lg:px-14">
        {/* KIRI: heading */}
        <div className="w-full max-w-xl lg:flex-1">
          <p
            className="mb-4 text-3xl text-neutral-700 sm:text-4xl"
            style={{
              fontFamily: '"Gochi Hand", cursive',
              transform: "rotate(-2deg)",
              display: "inline-block",
            }}
          >
            the full archive
          </p>

          <h2 className="text-[clamp(2.5rem,8vw,6rem)] font-black leading-[0.95] tracking-tight text-neutral-900">
            <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>All</span>
            <br />
            <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>work</span>{" "}
            <span
              className="align-top text-[0.45em] font-bold text-red-600"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              ({String(projects.length).padStart(2, "0")})
            </span>
          </h2>

          <p
            className="mt-6 max-w-md text-base leading-relaxed text-neutral-500 sm:text-lg"
            style={{ fontFamily: '"Inter Tight", sans-serif' }}
          >
            Every project I&apos;ve shipped or am still building, filed in one place.
            Each folder runs a working slice of the prototype, so open the ones that
            catch your eye.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <span className="h-px w-8 bg-neutral-900" />
            <span
              className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-900 sm:text-sm"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              folders of projects
            </span>
          </div>
        </div>

        {/* KANAN: folder interaktif */}
        <div className="relative flex w-full max-w-lg flex-col items-center justify-center lg:flex-1">
          <p
            className="z-40 mr-4 self-end text-2xl text-neutral-800 sm:text-3xl"
            style={{
              fontFamily: '"Gochi Hand", cursive',
              transform: "rotate(-3deg)",
            }}
          >
            ← pick one
          </p>

          <div className="pt-20">
            <Folder
              items={projects}
              label="Project Works"
              color="#911616ff"
              mode="flap"
              variant="solid"
              layout="row"
              size={1.4}
              openOn="click"
              draggable
              zoomOnClick
              intro
            />
          </div>
        </div>
      </section>

      {/* ---------------- GRID KARTU PROYEK ---------------- */}
      <section className="w-full px-4 pb-24 sm:px-8 lg:px-14">
        <div className="mb-12 flex items-end justify-between border-t border-neutral-200 pt-6">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-sm"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            files in projects
          </span>
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-sm"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            2025 — 2026
          </span>
        </div>

        <div className="project-grid mx-auto max-w-[1400px]">
          {projects.map((project, index) => {
            const projectStyle = {
              "--project-color": project.color,
              "--project-ink": project.ink,
              "--tab-index": index,
              "--tab-count": projects.length,
            } as CSSProperties;

            return (
              <div
                key={project.title}
                className={`project-stack__panel project-stack__card${
                  project.image ? " project-stack__card--preview" : ""
                }`}
                style={projectStyle}
              >
                <ProjectCard
                  project={project}
                  index={index}
                  total={projects.length}
                  zoomed={zoomed === project.title}
                  zoomedRef={zoomedRef}
                  onToggleZoom={() =>
                    setZoomed((current) =>
                      current === project.title ? null : project.title,
                    )
                  }
                  showNotes={false}
                />
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
