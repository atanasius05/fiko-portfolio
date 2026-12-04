import { useEffect, useRef, useState } from "react";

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

type SocialBarProps = {
  /** Jarak dari atas viewport (default "8.5rem", sama seperti di Home). */
  top?: string;
  /** Aktifkan sembunyi saat scroll (default true). Untuk halaman tanpa scroll
   *  seperti Contact, set false agar selalu tampil. */
  hideOnScroll?: boolean;
};

/**
 * Menu sosial: kotak (boxy), masuk/keluar beranimasi, highlight geser saat hover.
 * Dipakai bersama di Home & Contact.
 */
export default function SocialBar({ top = "8.5rem", hideOnScroll = true }: SocialBarProps) {
  const [hidden, setHidden] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<number | null>(null);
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

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!hideOnScroll) {
      setHidden(false);
      return undefined;
    }
    const updateVisibility = () => setHidden(window.scrollY > 48);
    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, [hideOnScroll]);

  const highlight = (index: number) => {
    const el = itemRefs.current[index];
    const box = boxRef.current;
    if (!el || !box) return;
    const elRect = el.getBoundingClientRect();
    const boxRect = box.getBoundingClientRect();
    setIndicator({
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
      className={`fixed left-1/2 z-[80] -translate-x-1/2 transition-[transform,opacity,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${visible
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none -translate-y-10 scale-95 opacity-0"
        }`}
      style={{ top }}
    >
      <div
        ref={boxRef}
        className="relative flex items-stretch border-2 border-black bg-white shadow-[4px_4px_0_0_#000] transition-shadow duration-300 hover:shadow-[6px_6px_0_0_#b91c1c]"
        onMouseLeave={() => setActive(null)}
        onBlur={() => setActive(null)}
      >
        {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map(
          (pos) => (
            <span
              key={pos}
              aria-hidden="true"
              className={`pointer-events-none absolute z-20 size-2 border border-red-500 bg-white ${pos}`}
            />
          ),
        )}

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
