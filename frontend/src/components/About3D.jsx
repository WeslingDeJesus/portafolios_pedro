import React from "react";
import { profile } from "../mock";

const About3D = () => {
  return (
    <section id="sobre-mi" className="relative py-20 md:py-28 overflow-hidden">
      {/* Vertical red band */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-[22%] w-[26%] red-band opacity-95"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-8 items-center">
        {/* Character image on left-center */}
        <div className="col-span-12 md:col-span-6 flex justify-center">
          <div className="relative w-full max-w-[500px] aspect-[4/5] overflow-hidden rounded-sm shadow-2xl">
            <img
              src={profile.about3DImage}
              alt="3D character render"
              className="w-full h-full object-cover"
              style={{ filter: "contrast(1.05) saturate(0.85)" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#5c0410]/20 pointer-events-none" />
          </div>
        </div>

        {/* Text block on the right */}
        <div className="col-span-12 md:col-span-6 md:pl-8">
          <h3 className="font-display text-4xl md:text-5xl font-bold tracking-[0.2em] text-[#5c0410] mb-8">
            3D ARTIST
          </h3>
          <p className="font-mono-soft text-[13px] md:text-sm uppercase leading-[1.9] tracking-[0.08em] text-[#2a0a10] max-w-lg">
            {profile.about3DDescription}
          </p>
        </div>
      </div>
    </section>
  );
};

export default About3D;
