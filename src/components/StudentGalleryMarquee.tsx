import { CSSProperties, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface StudentGalleryMarqueeProps {
  images: string[];
}

// Mixed card shapes give the "broken grid" feel: rows never line up across columns.
const ASPECTS = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[3/4]", "aspect-[5/4]"];

// secondsPerPhoto keeps scroll speed calm (~40px/s) regardless of how many photos a column has;
// slightly different values per column keep the columns drifting out of sync.
const COLUMNS = [
  { secondsPerPhoto: 10, reverse: false, offset: "", className: "" },
  { secondsPerPhoto: 11.5, reverse: true, offset: "-mt-32", className: "" },
  { secondsPerPhoto: 10.75, reverse: false, offset: "mt-10", className: "hidden md:block" },
];

const StudentGalleryMarquee = ({ images }: StudentGalleryMarqueeProps) => {
  const [selected, setSelected] = useState<string | null>(null);

  // Deal images round-robin into 3 columns.
  const columns = useMemo(
    () => COLUMNS.map((_, c) => images.filter((_, i) => i % COLUMNS.length === c)),
    [images],
  );

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [selected]);

  return (
    <section className="py-16 md:py-24 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10 md:mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Glimpse of Our Journey
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Real Future Doctors students, from admission day to campus life abroad.
          </p>
        </div>

        <div className="group relative max-w-5xl mx-auto h-[520px] md:h-[640px] overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-5 h-full">
            {columns.map((col, c) => {
              const cfg = COLUMNS[c];
              // Render the column twice so translating by -50% loops seamlessly.
              const loop = [...col, ...col];
              return (
                <div key={c} className={cn("relative", cfg.className)}>
                  <div
                    className={cn(
                      "animate-marquee-up motion-reduce:animate-none group-hover:[animation-play-state:paused]",
                      cfg.offset,
                    )}
                    style={
                      {
                        "--duration": `${Math.max(col.length, 1) * cfg.secondsPerPhoto}s`,
                        animationDirection: cfg.reverse ? "reverse" : "normal",
                      } as CSSProperties
                    }
                  >
                    {loop.map((src, i) => (
                      // Spacing via padding (not flex gap) keeps both halves exactly equal height.
                      <div key={`${src}-${i}`} className="pb-3 md:pb-5">
                        <button
                          type="button"
                          onClick={() => setSelected(src)}
                          aria-label="View student photo"
                          aria-hidden={i >= col.length ? true : undefined}
                          tabIndex={i >= col.length ? -1 : 0}
                          className={cn(
                            "block w-full overflow-hidden rounded-2xl shadow-md bg-gray-200",
                            "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            ASPECTS[(i + c * 2) % ASPECTS.length],
                          )}
                        >
                          <img
                            src={src}
                            alt="Future Doctors student"
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Soft fade at top and bottom edges */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-gray-50 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-gray-50 to-transparent" />
        </div>

        <div className="text-center mt-10 md:mt-12">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors duration-300"
          >
            View Full Gallery
          </Link>
        </div>
      </div>

      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            className="absolute top-4 right-4 text-white hover:text-gray-300"
            onClick={() => setSelected(null)}
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <img
            src={selected}
            alt="Future Doctors student"
            className="max-h-[90vh] max-w-full w-auto rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default StudentGalleryMarquee;
