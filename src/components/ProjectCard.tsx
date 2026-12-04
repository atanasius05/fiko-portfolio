import type { CSSProperties, Ref } from "react";

import CircularText from "./CircularText";
import TextLoop from "./TextLoop";
import type { PortfolioProject } from "./projectData";

/**
 * Props untuk {@link ProjectCard}. Kartu ini dirancang reusable: dipakai
 * baik di dalam ScrollStack (ProjectStackFolder) maupun di grid Projects.
 * Wrapper luar (div dengan warna/properti CSS) disediakan oleh pemanggil,
 * jadi kartu ini hanya merender konten di dalamnya.
 */
export interface ProjectCardProps {
  project: PortfolioProject;
  /** Indeks proyek (0-based). Dipakai untuk nomor "01", "02", dst. */
  index: number;
  /** Jumlah total proyek. Dipakai untuk distribusi lebar tab folder. */
  total: number;
  /** Apakah gambar kartu ini sedang di-zoom. */
  zoomed: boolean;
  /** Ref yang menempel ke elemen gambar saat di-zoom (untuk deteksi klik luar). */
  zoomedRef?: Ref<HTMLElement>;
  /** Toggle state zoom gambar. */
  onToggleZoom: () => void;
  /** Handler klik tab folder (di ScrollStack dipakai untuk scroll ke kartu). */
  onTabClick?: () => void;
  /**
   * Tampilkan kartu catatan "Made around people" & "Useful by design"
   * di kiri-kanan preview. Default `true`. Di halaman Projects (grid)
   * di-set `false` agar kartu lebih fokus ke gambar.
   */
  showNotes?: boolean;
}

/**
 * Satu kartu proyek berwarna dengan folder tab, header, stage (preview +
 * catatan), dan footer dengan stamp melingkar.
 */
export default function ProjectCard({
  project,
  index,
  total,
  zoomed,
  zoomedRef,
  onToggleZoom,
  onTabClick,
  showNotes = true,
}: ProjectCardProps) {
  const projectNumber = String(index + 1).padStart(2, "0");
  const tabStyle = { "--tab-index": index, "--tab-count": total } as CSSProperties;

  return (
    <>
      {/* Layer dekoratif lingkaran di-clip ke batas kartu (overflow:hidden),
          sehingga tidak bocor keluar halaman. Tab folder tetap bisa
          menonjol ke atas karena berada di luar wrapper ini. */}
      <div className="project-stack__bg" aria-hidden="true" />

      {/* Teks berjalan di latar kartu: judul proyek putih transparan. */}
      <div className="project-stack__watermark" aria-hidden="true">
        <TextLoop
          text={project.title}
          shape="line"
          speed={70}
          separator="✦"
          fontSize={300}
          fontWeight={800}
          letterSpacing={6}
          color="rgba(255, 255, 255, 0.5)"
          ribbon={false}
        />
      </div>

      <button
        type="button"
        className="project-stack__folder-tab"
        style={tabStyle}
        onClick={onTabClick}
        aria-label={`Buka file ${projectNumber} ${project.title}`}
      >
        <span>{projectNumber}</span>
        <span>{project.title}</span>
      </button>

      <div role="group" aria-label={`${projectNumber} ${project.title}`}>
        <header className="project-stack__header">
          <div>
            <p className="project-stack__eyebrow">
              {project.date} <span>·</span> {project.category}
            </p>
            <h3 className="project-stack__title">
              <span>{projectNumber}</span>
              {project.title}
            </h3>
          </div>
          <div className="project-stack__tags" aria-label="Project tags">
            {project.tags.map((tag) => (
              <span className="project-stack__tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </header>

        <div className={`project-stack__stage${showNotes ? " is-with-notes" : ""}`}>
          {showNotes && (
            <aside className="project-stack__note project-stack__note--left">
              <span className="project-stack__note-kicker">01 / THE FOCUS</span>
              <strong>Made around people.</strong>
              <p>
                Clear steps, thoughtful details, and less friction from the first interaction.
              </p>
            </aside>
          )}

          {project.image && (
            <figure
              ref={zoomed ? zoomedRef : undefined}
              className={`project-stack__preview${zoomed ? " is-zoomed" : ""}`}
              role="button"
              tabIndex={0}
              aria-label={`Perbesar ${project.title}`}
              aria-pressed={zoomed}
              onClick={onToggleZoom}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onToggleZoom();
                }
              }}
            >
              <img
                src={project.image}
                alt={project.imageAlt ?? `${project.title} preview`}
                loading="lazy"
              />
            </figure>
          )}

          {showNotes && (
            <aside className="project-stack__note project-stack__note--right">
              <span className="project-stack__note-kicker">02 / THE APPROACH</span>
              <strong>Useful by design.</strong>
              <p>{project.description} — shaped into a coherent, easy-to-use experience.</p>
            </aside>
          )}
        </div>

        <footer className="project-stack__footer">
          <p>{project.summary}</p>
          <div className="project-stack__stamp" aria-hidden="true">
            <CircularText
              text="WEB VIEW · WEB VIEW · "
              spinDuration={20}
              size={80}
              fontSize={11}
              fontWeight={900}
              color="var(--project-ink)"
            >
              <span className="project-stack__stamp-arrow">↗</span>
            </CircularText>
          </div>
        </footer>
      </div>
    </>
  );
}
