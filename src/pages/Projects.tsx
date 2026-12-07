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
  const [activeCategory, setActiveCategory] = useState("All");
  const zoomedRef = useRef<HTMLElement | null>(null);
  const categories = Array.from(new Set(projects.map((project) => project.category)));
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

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
      <section
        className="mx-auto flex w-[calc(100%/1.3)] max-w-[1292px] flex-col items-center justify-center gap-12 px-4 py-18 sm:px-8 lg:flex-row lg:gap-8 lg:px-14 lg:py-18"
        style={{ zoom: 1.3 }}
      >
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
            <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>Projects</span>{" "}
            <span
              className="align-top text-[0.45em] font-bold text-red-600"
              style={{ fontFamily: '"JetBrains Mono", monospace' }}
            >
              ({String(projects.length).padStart(2, "0")})
            </span>
          </h2>

          <p
            className="mt-5 max-w-md text-base leading-relaxed text-neutral-500 sm:text-lg"
            style={{ fontFamily: '"Inter Tight", sans-serif' }}
          >
            Every project I&apos;ve shipped or am still building, filed in one place.
            Each folder runs a working slice of the prototype, so open the ones that
            catch your eye.
          </p>

          <div
            className="mt-6 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter projects by category"
          >
            {["All", ...categories].map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter((project) => project.category === category).length;
              const isActive = activeCategory === category;
              const label =
                category === "Information Web"
                  ? "Info Web"
                  : category === "Web Application"
                    ? "Web App"
                    : category === "Web Prototype"
                      ? "Prototype"
                      : category === "Web Content Management System"
                        ? "CMS"
                        : category;

              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 font-jetbrains text-[10px] uppercase tracking-[0.12em] transition-colors sm:text-xs ${
                    isActive
                      ? "border-neutral-950 bg-neutral-950 text-white"
                      : "border-neutral-400 bg-white/80 text-neutral-800 hover:border-neutral-950 hover:bg-neutral-950 hover:text-white"
                  }`}
                >
                  <span>{label}</span>
                  <span className={isActive ? "text-white/65" : "text-neutral-500"}>
                    {count}
                  </span>
                </button>
              );
            })}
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

          <div className="pt-8 lg:pt-16">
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
      <section className="w-full px-4 pb-16 sm:px-8 lg:px-14">
        <div className="mx-auto mb-20 flex w-full max-w-[1440px] items-end justify-between border-t border-neutral-300 pt-4">
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-sm"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            filed {String(filteredProjects.length).padStart(2, "0")} projects
          </span>
          <span
            className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500 sm:text-sm"
            style={{ fontFamily: '"JetBrains Mono", monospace' }}
          >
            2025 — 2026
          </span>
        </div>

        <div className="project-grid mx-auto max-w-[1440px]">
          {filteredProjects.map((project, index) => {
            const projectStyle = {
              "--project-color": project.color,
              "--project-ink": project.ink,
              "--tab-index": index,
              "--tab-count": filteredProjects.length,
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
                  total={filteredProjects.length}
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

      {/* ---------------- SECTION CTA "STILL CURIOUS?" ---------------- */}
      <section className="w-full px-4 pb-24 sm:px-8 lg:px-14">
        <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-8 border-t border-neutral-200 pt-12 lg:flex-row lg:items-end">
          <div className="max-w-4xl">
            <p
              className="mb-3 text-3xl text-neutral-700 sm:text-4xl"
              style={{
                fontFamily: '"Gochi Hand", cursive',
                transform: "rotate(-2deg)",
                display: "inline-block",
              }}
            >
              still curious?
            </p>

            <h2 className="text-[clamp(2.5rem,7vw,4.5rem)] font-black leading-[0.85] tracking-tight text-neutral-900">
              <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>
                That&apos;s the archive.
              </span>
              <br />
              <span style={{ fontFamily: '"Inter Tight", sans-serif' }}>
                Ask me about any of it.
              </span>
            </h2>
          </div>

          {/* Tombol "GET IN TOUCH" */}
          <a
            href="/contact"
            className="group inline-flex shrink-0 items-center gap-3 border-2 border-black px-7 py-4 font-jetbrains text-sm font-bold uppercase tracking-[0.15em] text-black transition-all duration-200 hover:bg-black hover:text-white"
          >
            GET IN TOUCH
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-200 group-hover:translate-x-1"
            >
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
