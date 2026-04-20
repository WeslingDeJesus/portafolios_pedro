import React from "react";
import { Instagram } from "lucide-react";
import { profile } from "../mock";
import { WhatsAppIcon } from "./Header";

const Footer = () => {
  return (
    <footer className="relative bg-[#1a0308] text-white py-10 mt-10">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <span className="font-display text-3xl tracking-[0.2em] text-white">
            {profile.shortName}
          </span>
          <span className="font-mono-soft text-xs tracking-[0.25em] text-white/60">
            © {new Date().getFullYear()} {profile.name}
          </span>
        </div>

        <div className="flex items-center gap-6">
          <a
            href={profile.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-white hover:scale-110"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href={profile.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-white hover:scale-110"
            aria-label="WhatsApp"
          >
            <WhatsAppIcon size={20} />
          </a>
        </div>

        <p className="font-mono-soft text-[11px] tracking-[0.25em] text-white/50 uppercase">
          Born to Create
        </p>
      </div>
    </footer>
  );
};

export default Footer;
