import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

type CursorMode = "idle" | "grab" | "grabbing" | "pointer";

/**
 * Kursor kustom berupa oktagon hitam + pill "YOU" yang mengikuti posisi pointer.
 * Kursor asli disembunyikan via CSS di `index.css`; pada elemen interaktif tetap
 * ditampilkan sinyal lewat pill (grab / click).
 *
 * Catatan penting: posisi kursor ditulis LANGSUNG ke DOM lewat ref, bukan lewat
 * state React. Dulu posisi disimpan di state dan diperbarui dari event
 * `mousemove`, sehingga saat komponen lain memanggil `preventDefault()` pada
 * `pointerdown` (mis. drag sticker "2026"), browser berhenti mengirim
 * `mousemove` dan kursor terlihat "macet" di titik pertama kali di-hold.
 * Sekarang kita memakai `pointermove` (tetap terkirim selama drag) dan menulis
 * transform tanpa menunggu render React.
 */
export default function CustomCursor() {
  /**
   * Kursor kustom hanya relevan untuk perangkat berpointer presisi (mouse/trackpad).
   * Di layar sentuh / mobile komponen tidak dirender sama sekali agar tidak
   * menyisakan elemen mengambang dan event mouse palsu.
   */
  const [enabled, setEnabled] = useState(false);
  // kursor kustom tampil / tersembunyi (saat pointer keluar dari halaman)
  const [visible, setVisible] = useState(true);
  // status hover elemen interaktif (dibaca dari `cursor` inline elemen di bawah pointer)
  const [mode, setMode] = useState<CursorMode>("idle");

  const dotRef = useRef<HTMLDivElement | null>(null);
  const pillRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  // posisi pointer paling baru + posisi awal pill
  const targetRef = useRef({ x: -100, y: -100 });
  // salinan mode terbaru untuk menghindari setState berulang
  const modeRef = useRef<CursorMode>("idle");

  // Pantau kemampuan pointer perangkat (desktop = pointer presisi + bisa hover).
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Gerak kursor: oktagon menempel persis, pill menyusul dengan easing.
  useLayoutEffect(() => {
    if (!enabled) return;
    const dot = dotRef.current;
    const pill = pillRef.current;
    if (!dot || !pill) return;

    const target = targetRef.current;
    const smooth = { x: target.x, y: target.y };

    const paintDot = () => {
      // `--cursor-scale` diatur lewat style React dan cukup diubah saat mode
      // berubah; transform cukup ditulis sekali per gerakan.
      dot.style.transform =
        `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) ` +
        "scale(var(--cursor-scale, 1))";
    };

    const paintPill = () => {
      pill.style.transform = `translate3d(${smooth.x}px, ${smooth.y}px, 0)`;
    };

    const tick = () => {
      rafRef.current = null;
      const dx = target.x - smooth.x;
      const dy = target.y - smooth.y;
      if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
        smooth.x = target.x;
        smooth.y = target.y;
        paintPill();
        return;
      }
      smooth.x += dx * 0.9;
      smooth.y += dy * 0.9;
      paintPill();
      rafRef.current = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (rafRef.current === null) rafRef.current = requestAnimationFrame(tick);
    };

    /**
     * Membaca nilai `cursor` inline pada elemen di bawah pointer (mis. yang
     * dipasang TechText: "grab" / "grabbing" / "pointer"). Visual cursor asli
     * memang ditimpa `cursor: none`, tapi nilai inline-nya tetap bisa dibaca
     * sehingga kursor kustom bisa memberi sinyal yang sama.
     */
    const readMode = (x: number, y: number): CursorMode => {
      // `elementsFromPoint` mengembalikan seluruh elemen pada titik tersebut (urut dari
      // paling atas). Dipakai agar sinyal `cursor` dari layer bawah (mis. TechText) tetap
      // terbaca walau ada layer lain (kanvas Lanyard) yang menutupinya secara visual.
      const nodes = document.elementsFromPoint(x, y) as HTMLElement[];
      for (const node of nodes) {
        const value = node.style?.cursor;
        // `move` dipakai sticker "2026" (inline style) -> tampilkan state drag.
        if (value === "move") return "grabbing";
        if (value === "grabbing" || value === "grab" || value === "pointer") return value;
      }
      return "idle";
    };

    const onMove = (event: PointerEvent) => {
      // Sentuhan tidak punya kursor yang perlu digambar.
      if (event.pointerType === "touch") return;

      target.x = event.clientX;
      target.y = event.clientY;
      // Tulis posisi sebelum hit-test supaya kursor tidak pernah tertinggal
      // walau `readMode` di bawah ini memakan waktu.
      paintDot();
      wake();

      const next = readMode(event.clientX, event.clientY);
      if (next !== modeRef.current) {
        modeRef.current = next;
        setMode(next);
      }
    };

    // Pointer keluar dari jendela halaman -> sembunyikan kursor kustom
    const onLeave = () => setVisible(false);
    // Pointer masuk kembali -> tampilkan kursor kustom
    const onEnter = () => setVisible(true);

    paintDot();
    paintPill();
    // `pointermove` dipakai (bukan `mousemove`) karena tetap terkirim saat drag.
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [enabled]);

  // Sembunyikan kursor asli hanya ketika kursor kustom aktif (pointer berada di halaman).
  // Saat pointer keluar halaman, kembalikan kursor asli agar user tetap bisa melihatnya.
  useEffect(() => {
    if (enabled && visible) {
      document.documentElement.classList.add("cursor-none-app");
    } else {
      document.documentElement.classList.remove("cursor-none-app");
    }
    return () => document.documentElement.classList.remove("cursor-none-app");
  }, [enabled, visible]);

  // Di perangkat sentuh (mobile/tablet) tidak ada yang perlu dirender.
  if (!enabled) return null;

  return (
    <>
      {/* Segi delapan (oktagon) hitam yang mengikuti pointer secara langsung.
          Membesar saat berada di atas elemen interaktif. */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-4 w-4 -translate-x-1/2 -translate-y-1/2 bg-black transition-opacity duration-150"
        style={
          {
            opacity: visible ? 1 : 0,
            "--cursor-scale": mode === "idle" ? 1 : 1.8,
            // oktagon dengan sisi atas & bawah rata (flat-top / flat-bottom)
            clipPath:
              "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
          } as CSSProperties
        }
      />

      {/* Pill yang mengikuti titik, rounded pada 3 sudut (atas kiri = 0).
          Label & warna berubah saat hover elemen yang bisa di-drag/diklik. */}
      <div
        ref={pillRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-[9998] flex h-8 items-center rounded-tl-none rounded-tr-2xl rounded-br-2xl rounded-bl-2xl px-3 font-mono text-sm font-medium transition-opacity duration-150 ${
          mode === "idle" ? "bg-black text-white" : "bg-red-400 text-black"
        }`}
        style={{
          opacity: visible ? 1 : 0,
          marginTop: "3px",
        }}
      >
        {mode === "idle" ? "YOU" : mode === "pointer" ? "CLICK" : "DRAG"}
      </div>
    </>
  );
}
