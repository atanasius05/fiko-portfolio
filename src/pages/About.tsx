import { useState } from "react";

import portraitFront from "../assets/left.jpg";
import portraitBack from "../assets/right.jpg";

/**
 * Halaman ABOUT — profil singkat (route "/about").
 */
export default function About() {
  const [photoFlipped, setPhotoFlipped] = useState(false);

  const facts = [
    { label: "Practice", value: "Fullstack development & UI/UX design", color: "bg-sky-400" },
    { label: "Design", value: "Prototyping, visual design, user research", color: "bg-amber-400" },
    { label: "Build", value: "Thoughtful interfaces and clean code", color: "bg-emerald-500" },
    { label: "Based in", value: "Indonesia", color: "bg-violet-500" },
    { label: "Available for", value: "Full-time, contract & thoughtful projects", color: "bg-rose-500" },
  ];

  return (
    <section
      className="relative z-10 px-4 py-10 text-black sm:px-8 lg:py-12"
      style={{ fontFamily: '"Bricolage Grotesque", sans-serif' }}
    >
      <div className="relative mx-auto max-w-[1000px] border border-amber-500 bg-white/90 px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:min-h-[720px] lg:px-10 lg:pb-12">
        <span className="absolute -top-7 left-0 bg-amber-400 px-2 py-1 font-jetbrains text-[11px] uppercase tracking-[0.12em]">
          Main bio
        </span>

        {[
          "-left-1 -top-1",
          "-right-1 -top-1",
          "-bottom-1 -left-1",
          "-bottom-1 -right-1",
        ].map((position) => (
          <span
            key={position}
            aria-hidden="true"
            className={`pointer-events-none absolute size-2 border border-amber-500 bg-white ${position}`}
          />
        ))}

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-7">
            <h1 className="max-w-[540px] text-[clamp(1.7rem,3.4vw,2.4rem)] font-bold leading-[1.05] tracking-[-0.04em]">
              I&apos;m Fiko, a{" "}
              <span className="relative inline-block">
                <span className="relative z-10">Fullstack Developer</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[0.04em] h-[0.27em] -rotate-1 bg-amber-300/80"
                />
              </span>{" "}
              &amp; UI/UX Designer who turns complex ideas into clear, useful experiences.
            </h1>

            <ul className="mt-6 flex max-w-xl flex-wrap gap-2 text-sm">
              {[
                ["Interaction Design", "bg-sky-500"],
                ["Prototyping", "bg-amber-500"],
                ["User Research", "bg-emerald-600"],
                ["Visual Design", "bg-rose-500"],
              ].map(([label, color]) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded border border-neutral-200 bg-white px-3 py-1.5"
                >
                  <span aria-hidden="true" className={`size-1.5 rounded-full ${color}`} />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-5 max-w-[650px] text-[17px] leading-[1.65] sm:text-lg">
              I work across product interfaces and fullstack development, from shaping
              thoughtful user flows to building polished, interactive experiences.
            </p>

            <div className="mt-10 max-w-[680px]">
              <div className="flex items-center justify-between border-y border-black py-2.5">
                <h2 className="text-sm font-semibold">
                  Quick facts
                </h2>
                <span className="font-jetbrains text-[10px] text-neutral-500">fiko / about</span>
              </div>

              <dl>
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="grid grid-cols-[minmax(95px,0.28fr)_1fr] items-center gap-3 border-b border-neutral-200 py-3 sm:grid-cols-[minmax(115px,0.3fr)_1fr] sm:gap-4"
                  >
                    <dt className="flex items-center gap-2 font-jetbrains text-[10px] tracking-wide text-neutral-500 sm:text-[11px]">
                      <span aria-hidden="true" className={`size-1.5 shrink-0 rounded-full ${fact.color}`} />
                      {fact.label}
                    </dt>
                    <dd className="text-sm leading-snug sm:text-base">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="flex flex-col items-center gap-5 lg:col-span-5 lg:pt-10">
            <div className="[perspective:1000px]">
              <div
                className={`relative h-[320px] w-[min(60vw,230px)] transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${
                  photoFlipped ? "[transform:rotateY(180deg)]" : ""
                }`}
              >
                <figure className="absolute inset-0 rotate-[-3deg] border border-neutral-200 bg-[#fbfaf6] p-2.5 pb-4 shadow-[0_12px_28px_rgba(0,0,0,0.1)] [backface-visibility:hidden]">
                  <img
                    src={portraitFront}
                    alt="Fiko"
                    className="h-[260px] w-full object-cover"
                  />
                  <figcaption className="caveat-font mt-1 text-center text-xl text-neutral-700">
                    it&apos;s me
                  </figcaption>
                </figure>
                <figure className="absolute inset-0 rotate-[3deg] border border-neutral-200 bg-[#fbfaf6] p-2.5 pb-4 shadow-[0_12px_28px_rgba(0,0,0,0.1)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  <img
                    src={portraitBack}
                    alt="Fiko at work"
                    className="h-[260px] w-full object-cover"
                  />
                  <figcaption className="caveat-font mt-1 text-center text-xl text-neutral-700">
                    behind the scenes
                  </figcaption>
                </figure>
              </div>
            </div>

            <button
              type="button"
              aria-pressed={photoFlipped}
              onClick={() => setPhotoFlipped((flipped) => !flipped)}
              className="group flex min-h-10 items-center gap-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-500"
            >
              <span className="grid size-9 place-items-center rounded-full border border-neutral-300 transition-colors group-hover:bg-amber-300">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className={`size-4 transition-transform duration-500 ${photoFlipped ? "rotate-180" : ""}`}
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                >
                  <path d="M20 7v5h-5M4 17v-5h5" />
                  <path d="M6.1 9A6.5 6.5 0 0 1 17 6.5L20 12M4 12l3 5.5A6.5 6.5 0 0 0 18 15" />
                </svg>
              </span>
              <span className="caveat-font text-xl text-neutral-600">
                {photoFlipped ? "flip it back" : "flip it, there’s more on the back"}
              </span>
            </button>

            <aside className="mt-5 w-[min(70vw,260px)] rotate-[3deg] bg-[#f7d98c] px-5 py-4 shadow-[0_12px_22px_rgba(0,0,0,0.12)] lg:mt-16 lg:self-end">
              <p className="text-[16px] leading-[1.5]">
                I care about the small details that make digital products feel clear,
                considered, and genuinely useful.
              </p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
