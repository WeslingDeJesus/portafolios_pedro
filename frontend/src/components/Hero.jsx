import React from "react";
import { profile } from "../mock";
import { Button } from "./ui/button";

const Hero = () => {
  const scrollTo = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="top" className="relative min-h-screen pt-28 pb-10 overflow-hidden">
      {/* Vertical red band */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[28%] md:w-[22%] lg:w-[18%] red-band"
      />

      <div className="relative max-w-[1440px] mx-auto px-6 md:px-10 grid grid-cols-12 gap-6 min-h-[calc(100vh-120px)]">
        {/* Left text block */}
        <div className="col-span-12 md:col-span-3 flex flex-col justify-end pb-16 slide-left">
          <h1 className="font-display text-5xl md:text-6xl font-bold text-[#2a0a10] tracking-[0.25em] leading-none">
            {profile.role1}
          </h1>
          <h2 className="font-display text-2xl md:text-3xl font-medium text-[#2a0a10] tracking-[0.3em] mt-3">
            {profile.role2}
          </h2>
          <p className="font-mono-soft text-xs tracking-[0.3em] text-[#5c0410] mt-6">
            {profile.tagline}
          </p>

          <Button
            onClick={() => scrollTo("#contactame")}
            className="mt-10 w-fit rounded-md bg-[#8a0a14] hover:bg-[#a00a18] text-white font-mono-soft tracking-[0.2em] px-10 py-6 shadow-[0_6px_0_0_#3a0008] hover:shadow-[0_3px_0_0_#3a0008] hover:translate-y-[3px]"
          >
            CONTACTAME
          </Button>
        </div>

        {/* Center split portrait */}
        <div className="col-span-12 md:col-span-5 flex items-end justify-center">
          <div className="split-portrait w-full max-w-[520px] aspect-[3/4] fade-up shadow-2xl">
            <img
              src={profile.heroImage}
              alt="Pedro JS portrait"
              loading="eager"
            />
          </div>
        </div>

        {/* Right description + skills */}
        <div className="col-span-12 md:col-span-4 flex flex-col justify-between py-4 slide-right">
          <p className="font-mono-soft text-[13px] md:text-sm uppercase leading-[1.9] tracking-[0.08em] text-[#2a0a10] max-w-md ml-auto">
            {profile.heroDescription}
          </p>

          <ul className="mt-10 space-y-5 md:space-y-6 ml-auto text-right">
            {profile.skills.map((skill, i) => (
              <li
                key={skill}
                className="font-display text-xl md:text-2xl tracking-[0.25em] font-bold text-[#5c0410] hover:text-[#a00a18] cursor-default"
                style={{ animationDelay: `${0.3 + i * 0.15}s` }}
              >
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
