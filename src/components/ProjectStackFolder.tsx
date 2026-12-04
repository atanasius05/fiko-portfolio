import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import ScrollStack, { ScrollStackItem } from "./ScrollStack";
import type { ScrollStackHandle } from "./ScrollStack";
import ProjectCard from "./ProjectCard";

import { projects } from "./projectData";
import "./ProjectStackFolder.css";

/**
 * Setiap proyek menjadi satu folder berwarna dan seluruh folder ditumpuk
 * dengan animasi ScrollStack saat halaman digulir.
 */
export default function ProjectStackFolder() {
  // Judul proyek yang gambarnya sedang di-zoom (null = tidak ada).
  const [zoomed, setZoomed] = useState<string | null>(null);
  const zoomedRef = useRef<HTMLElement | null>(null);
  // API ScrollStack untuk melompat ke kartu saat tab folder diklik.
  const stackRef = useRef<ScrollStackHandle | null>(null);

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
    <section className="project-stack-section relative z-10 w-full px-4 py-20 sm:px-8 lg:py-28">
      <div className="project-stack-section__intro mx-auto mb-12 max-w-3xl text-center">
        <p
          className="mb-3 inline-block text-3xl text-neutral-700 sm:text-4xl"
          style={{ fontFamily: '"Gochi Hand", cursive', transform: "rotate(-2deg)" }}
        >
          pick a project file
        </p>
        <h2
          className="text-[clamp(2.25rem,7vw,4.5rem)] font-black leading-none tracking-tight text-neutral-950"
          style={{ fontFamily: '"Inter Tight", sans-serif' }}
        >
          Work, in layers.
        </h2>
        <p
          className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-neutral-500 sm:text-lg"
          style={{ fontFamily: '"Inter Tight", sans-serif' }}
        >
          Scroll through the project files. Each folder brings one selected work to the front.
        </p>
      </div>

      <ScrollStack
        ref={stackRef}
        className="project-stack-scroll mx-auto max-w-[1440px]"
        useWindowScroll
        itemDistance={200}
        itemStackDistance={15}
        stackPosition="12%"
        itemScale={0.04}
        baseScale={1}
        dimAmount={0}
        holdDistance={240}
      >
        {projects.map((project, index) => {
          const projectStyle = {
            "--project-color": project.color,
            "--project-ink": project.ink,
            "--tab-index": index,
            "--tab-count": projects.length,
          } as CSSProperties;

          return (
            <ScrollStackItem
              key={project.title}
              itemClassName={`project-stack__panel project-stack__card${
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
                  setZoomed((current) => (current === project.title ? null : project.title))
                }
                onTabClick={() => stackRef.current?.scrollToIndex(index)}
              />
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}
