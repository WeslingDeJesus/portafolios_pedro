import React, { useEffect, useState } from "react";
import { Instagram } from "lucide-react";
import { profile } from "../mock";

// Simple WhatsApp SVG icon because lucide-react does not include a dedicated one by default
const WhatsAppIcon = ({ size = 20, className = "" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
  </svg>
);

const navItems = [
  { label: "PROYECTOS", href: "#proyectos" },
  { label: "SOBRE MI", href: "#sobre-mi" },
  { label: "CONTACTAME", href: "#contactame" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAnchor = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all ${
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-10 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#top"
          onClick={(e) => handleAnchor(e, "#top")}
          className="font-display text-3xl md:text-4xl font-bold tracking-[0.15em] text-[#5c0410] hover:text-[#8a0a14]"
        >
          {profile.shortName}
        </a>

        {/* Nav + Social */}
        <div className="flex items-center gap-6 md:gap-10">
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleAnchor(e, item.href)}
                className="font-mono-soft text-sm tracking-[0.2em] text-[#5c0410] hover:text-[#a00a18] relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-[#a00a18] hover:after:w-full after:transition-all"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Social pill */}
          <div className="flex items-center gap-3 bg-[#5c0410] text-white px-4 py-2.5 rounded-bl-2xl rounded-br-2xl rounded-tr-2xl rounded-tl-sm shadow-lg">
            <a
              href={profile.instagramLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffb4bc] hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram size={20} strokeWidth={2} />
            </a>
            <span className="w-px h-5 bg-white/30" />
            <a
              href={profile.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#ffb4bc] hover:scale-110"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={20} />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
export { WhatsAppIcon };
