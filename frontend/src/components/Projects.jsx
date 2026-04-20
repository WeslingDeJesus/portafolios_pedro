import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { projects, profile } from "../mock";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";

const Projects = () => {
  const trackRef = useRef(null);
  const [activeProject, setActiveProject] = useState(null);

  const scroll = (dir) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = track.clientWidth * 0.7 * (dir === "left" ? -1 : 1);
    track.scrollBy({ left: amount, behavior: "smooth" });
  };

  return (
    <section id="proyectos" className="relative py-24 md:py-32 overflow-hidden">
      {/* Vertical band */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30%] md:w-[24%] red-band"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-12 gap-8 mb-14">
          <div className="col-span-12 md:col-span-5 flex items-center md:justify-center">
            <h2 className="font-display text-5xl md:text-6xl font-bold tracking-[0.15em] text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)]">
              PROYECTOS
            </h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="font-mono-soft text-[13px] md:text-sm uppercase leading-[1.9] tracking-[0.08em] text-[#2a0a10]">
              {profile.projectsDescription}
            </p>
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          {/* Arrows */}
          <button
            onClick={() => scroll("left")}
            aria-label="Previous"
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-[#5c0410] hover:text-[#a00a18] hover:scale-110"
          >
            <ChevronLeft size={48} strokeWidth={2.5} />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Next"
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center text-[#5c0410] hover:text-[#a00a18] hover:scale-110"
          >
            <ChevronRight size={48} strokeWidth={2.5} />
          </button>

          {/* Track */}
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto scroll-smooth px-14 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {projects.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveProject(p)}
                className="project-card group relative flex-shrink-0 w-[260px] md:w-[300px] aspect-[3/4] bg-white rounded-xl overflow-hidden border border-[#e7d8da] snap-center focus:outline-none focus:ring-2 focus:ring-[#a00a18]"
              >
                <img
                  src={p.cover}
                  alt={p.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a0a10]/90 via-[#2a0a10]/40 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="font-display text-white text-lg tracking-[0.15em] font-bold">
                    {p.title}
                  </p>
                  <p className="font-mono-soft text-white/80 text-[11px] uppercase tracking-[0.2em] mt-1">
                    {p.category}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Project Modal */}
      <Dialog open={!!activeProject} onOpenChange={(o) => !o && setActiveProject(null)}>
        <DialogContent className="max-w-3xl bg-white border-[#5c0410] border-2 p-0 overflow-hidden">
          {activeProject && (
            <>
              <div className="relative aspect-[16/9] w-full overflow-hidden">
                <img
                  src={activeProject.cover}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setActiveProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#5c0410] text-white flex items-center justify-center hover:bg-[#a00a18]"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <DialogHeader>
                  <DialogTitle className="font-display text-3xl tracking-[0.15em] text-[#5c0410]">
                    {activeProject.title}
                  </DialogTitle>
                  <DialogDescription className="font-mono-soft text-xs uppercase tracking-[0.25em] text-[#8a0a14] mt-1">
                    {activeProject.category}
                  </DialogDescription>
                </DialogHeader>
                <p className="font-mono-soft text-sm uppercase leading-[1.9] tracking-[0.06em] text-[#2a0a10] mt-6">
                  {activeProject.description}
                </p>
                <div className="mt-8 border-2 border-dashed border-[#5c0410]/30 rounded-lg p-6 text-center">
                  <p className="font-mono-soft text-xs uppercase tracking-[0.2em] text-[#8a0a14]">
                    [ Espacio reservado para más imágenes del proyecto ]
                  </p>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Projects;
