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
    { label: "Based in", value: "Yogyakarta, Indonesia", color: "bg-violet-500" },
    { label: "Available for", value: "Full-time, contract & thoughtful projects", color: "bg-rose-500" },
  ];

  /** Data pengalaman kerja untuk timeline di bawah kotak Main Bio. */
  const experiences = [
    {
      company: "PT Komuri GeekGarden Indonesia",
      role: "UI/UX Designer",
      location: "On-site · Yogyakarta, Indonesia",
      period: "September 2026 — Current",
      icon: "GG",
      iconBg: "bg-yellow-400",
      highlights: [
        "Contributed to end-to-end UI/UX design for web and mobile products, from requirement discovery and user flows to wireframes, high-fidelity prototypes, and developer-ready handoff files in Figma.",
        "Built a reusable component library of 100+ components (typography, color, spacing, and layout), cutting design time for new screens by about 40%.",
        "Designed user-centered interfaces grounded in user personas and user needs, mapping each feature and interaction to the goals, pain points, and behaviors of target users.",
        "Collaborated with developers, System Analysts, and project managers to ensure design feasibility, clarify edge cases, and support accurate implementation.",
      ],
    },
    {
      company: "Freelance Developer",
      role: "Product Engineer, Mobile Developer and UI/UX Designer",
      location: "Remote · Indonesia",
      period: "August 2025 — September 2026",
      icon: "FD",
      iconBg: "bg-emerald-400",
      highlights: [
        "Delivered 4 end-to-end projects (web dashboard, Android app, CMS, and company profile sites) independently, from requirement gathering and UI/UX design in Figma to deployment and client handover.",
        "Built fullstack web applications with Laravel and React.js, including an admin dashboard and a hospital CMS that lets staff manage content without technical assistance.",
        "Developed an Android app with content and exercise results synced to the backend through RESTful APIs.",
        "Managed version control and collaboration using Git and GitHub across all projects.",
      ],
    },
    {
      company: "PT Digital Nusantara Adisolusi",
      role: "Fullstack Developer",
      location: "On-site · Yogyakarta, Indonesia",
      period: "August 2025 — February 2026",
      icon: "DNA",
      iconBg: "bg-teal-400",
      highlights: [
        "Designed and built responsive web and mobile interfaces using Figma, React.js, and TypeScript across 3 production-grade platforms: Rumah Karya Vokasi LMS, MCMI-IV Dashboard, and Omni-Wallet, delivering 30+ screens and 35+ reusable components0.",
        "Integrated 40+ RESTful API endpoints with custom React Hooks and implemented form validation with Zod and MUI, standardizing validation logic across all platforms and reducing code duplication by around 30%.",
        "Collaborated with PMs, backend engineers, and QA through Git-based workflows on GitHub and GitLab, submitting 100+ commits and 50+ pull/merge requests with peer code reviews, and maintaining clean branching (feature, develop, main) for smooth releases.",
      ],
    },
    {
      company: "Kantor Sumber Daya Manusia - UAJY",
      role: "Student Staff - Social Media & Graphic Designer",
      location: "On-site · Yogyakarta, Indonesia",
      period: "August 2024 — August 2025",
      icon: "KSDM",
      iconBg: "bg-blue-400",
      highlights: [
        "Managed and developed the official social media accounts of the HR Office, producing 80+ content pieces (feeds, stories, and reels) and growing Instagram reach by 30% and followers by 20% over 12 months.",
        "Designed all graphic assets for the HR Office, including 60+ posters, infographics, banners, and internal announcements, using Adobe Photoshop, Illustrator, and Canva, while maintaining consistent visual branding across all channels.",
        "Documented and published 20+ HR work programs (training, recruitment, and employee events) through photography, video, and social media coverage, supporting transparent internal communication.",
        "Coordinated with HR staff and university stakeholders to meet publication deadlines, delivering content within 1-2 days of each event.",
      ],
    },
  ];

  /** Data skill & tools untuk section di bawah Experience & Education. */
  const skillGroups = [
    {
      title: "Frontend & Web",
      color: "text-violet-600",
      skills: [
        "React & TypeScript",
        "Next.js",
        "Tailwind CSS",
        "HTML / CSS",
        "JavaScript",
        "Flutter",
      ],
      note: "Crafting fast, accessible, and responsive interfaces.",
    },
    {
      title: "Design & Prototyping",
      color: "text-violet-600",
      skills: [
        "Figma",
        "UI/UX Design",
        "Wireframing",
        "User Flows",
        "Prototyping",
        "Visual Design",
      ],
      note: "Turning ideas into intuitive, user-centered designs.",
    },
    {
      title: "Backend & Tools",
      color: "text-violet-600",
      skills: [
        "Node.js",
        "PHP",
        "REST API",
        "Git & GitHub",
        "Laravel",
        "Spring Boot",
        "Postman",
      ],
      note: "Building solid systems from database to deployment.",
    },
    {
      title: "Media",
      color: "text-violet-600",
      skills: [
        "Adobe Photoshop",
        "Adobe Illustrator",
        "Canva",
        "Figma",
      ],
      note: "Creating polished visual assets and brand materials.",
    },
  ];

  /** Data pendidikan untuk bagian di bawah Experience. */
  const education = [
    {
      period: "2022 — 2026",
      degree: "Bachelor of Informatics Engineering",
      school: "Universitas Atma Jaya Yogyakarta · Indonesia",
      highlights: [
        "Focused on software engineering, web development, and human-computer interaction.",
        "Built multiple fullstack projects as part of coursework and personal exploration.",
      ],
    },
    {
      period: "2019 — 2022",
      degree: "Senior High School — Science Stream",
      school: "SMAK. Augustinus Kediri · Indonesia",
      score: "Graduated with honours",
    },
  ];

  return (
    <section
      className="relative z-10 px-4 py-10 text-black sm:px-8 lg:py-12"
      style={{ fontFamily: '"Bricolage Grotesque", sans-serif' }}
    >
      <div
        id="about-main-bio"
        className="relative mx-auto max-w-[1000px] scroll-mt-28 border border-rose-500 bg-white/90 px-5 pb-8 pt-10 sm:px-8 sm:pb-10 sm:pt-12 lg:min-h-[720px] lg:px-10 lg:pb-12"
      >
        <span className="absolute -top-7 left-0 bg-rose-500 px-2 py-1 font-jetbrains text-[11px] uppercase tracking-[0.12em]">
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
            className={`pointer-events-none absolute size-2 border border-rose-500 bg-white ${position}`}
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
                ["Fullstack Development", "bg-emerald-600"],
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
                className={`relative h-[320px] w-[min(60vw,230px)] transition-transform duration-700 [transform-style:preserve-3d] motion-reduce:transition-none ${photoFlipped ? "[transform:rotateY(180deg)]" : ""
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

      {/* Kotak EXPERIENCE & EDUCATION di bawah Main Bio */}
      <div
        id="about-experience"
        className="relative mx-auto mt-16 max-w-[1000px] scroll-mt-28 border border-rose-500 bg-white/90 px-5 pb-10 pt-10 sm:px-8 lg:px-10"
      >
        <span className="absolute -top-7 left-0 bg-rose-500 px-2 py-1 font-jetbrains text-[11px] uppercase tracking-[0.12em] text-white">
          Experience &amp; Education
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
            className={`pointer-events-none absolute size-2 border border-rose-500 bg-white ${position}`}
          />
        ))}

        {/* Header Experience */}
        <div className="flex items-center justify-between">
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-tight text-neutral-400">
            Experience
          </h2>
          <span className="caveat-font text-xl text-neutral-500">
            ↓ it&apos;s a real path.
          </span>
        </div>

        <div className="mt-6 border-t border-neutral-200 pt-6">
          {/* Timeline Experience */}
          <div className="relative">
            {/* Garis kurva timeline (SVG) */}
            <svg
              aria-hidden="true"
              className="absolute left-[19px] top-0 h-full w-[2px] -translate-x-1/2 text-neutral-300"
              viewBox="0 0 2 100"
              preserveAspectRatio="none"
            >
              <path
                d="M1 0 Q 1 20, 1 50 Q 1 80, 1 100"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
            </svg>

            <ul className="space-y-8 pl-12">
              {experiences.map((exp) => (
                <li key={exp.company} className="relative">
                  {/* Titik timeline */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-12 top-1 grid size-10 place-items-center rounded-full border-2 border-white ${exp.iconBg} text-sm font-bold text-white shadow-md`}
                  >
                    {exp.icon}
                  </span>

                  <div className="rounded-lg bg-neutral-50 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-xl font-bold tracking-tight text-black">
                          {exp.company}
                        </h3>
                      </div>
                      <span className="rounded-full border border-sky-300 bg-sky-50 px-3 py-1 font-jetbrains text-[11px] text-sky-700">
                        {exp.period}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-neutral-600">
                      <span className="font-semibold text-black">{exp.role}</span>
                      <span className="mx-1 text-neutral-400">·</span>
                      {exp.location}
                    </p>

                    <ul className="mt-3 space-y-2">
                      {exp.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-[15px] leading-relaxed text-neutral-700"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-400"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-tight text-neutral-400">
              Education
            </h2>
          </div>

          <div className="mt-6 border-t border-neutral-200 pt-6">
            <div className="space-y-8 pl-12">
              {education.map((edu, idx) => (
                <div
                  key={idx}
                  className="relative grid grid-cols-[120px_1fr] items-start gap-6"
                >
                  <span
                    aria-hidden="true"
                    className="absolute -left-12 top-1 size-2.5 rounded-full bg-emerald-400 ring-4 ring-emerald-100"
                  />
                  <span className="font-jetbrains text-[12px] tracking-wide text-neutral-500">
                    {edu.period}
                  </span>
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-black">
                      {edu.degree}
                    </h3>
                    {edu.school && (
                      <p className="mt-0.5 text-sm text-neutral-600">{edu.school}</p>
                    )}
                    {edu.highlights && (
                      <ul className="mt-3 space-y-2">
                        {edu.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-[15px] leading-relaxed text-neutral-700"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-sky-400"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    {edu.score && (
                      <p className="mt-2 text-[15px] font-semibold text-black">
                        {edu.score}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Kotak SKILLS & TOOLS di bawah Experience & Education */}
      <div
        id="about-skills"
        className="relative mx-auto mt-16 max-w-[1000px] scroll-mt-28 border border-rose-500 bg-white/90 px-5 pb-10 pt-10 sm:px-8 lg:px-10"
      >
        <span className="absolute -top-7 left-0 bg-rose-500 px-2 py-1 font-jetbrains text-[11px] uppercase tracking-[0.12em] text-white">
          Skills &amp; Tools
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
            className={`pointer-events-none absolute size-2 border border-rose-500 bg-white ${position}`}
          />
        ))}

        {/* Header Skills */}
        <div className="flex items-start justify-between">
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-bold tracking-tight text-neutral-400">
            Skills
          </h2>
          <span className="caveat-font text-xl text-neutral-500">
            grouped like component sets. hover one.
          </span>
        </div>

        {/* Grid 2 kolom skill groups */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.title} className="group">
              <h3 className={`mb-3 flex items-center gap-1.5 text-sm font-semibold ${group.color}`}>
                <span aria-hidden="true" className="text-base">
                  ✦
                </span>
                {group.title}
              </h3>

              <div className="relative rounded-xl border border-dashed border-violet-300 p-5 transition-colors duration-200 group-hover:border-solid group-hover:border-violet-500">
                {/* Handle sudut, hanya muncul saat di-hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[3px] -top-[3px] size-2 border border-violet-500 bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[3px] -top-[3px] size-2 border border-violet-500 bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[3px] -left-[3px] size-2 border border-violet-500 bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-[3px] -right-[3px] size-2 border border-violet-500 bg-white opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                />

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-neutral-800 bg-white px-3.5 py-1.5 text-sm font-medium text-neutral-800 transition-colors hover:bg-violet-100 hover:text-violet-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                {group.note && (
                  <p className="mt-4 text-sm text-neutral-600">{group.note}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
