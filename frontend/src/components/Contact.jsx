import React, { useState } from "react";
import { Instagram } from "lucide-react";
import { toast } from "sonner";
import { profile } from "../mock";
import { WhatsAppIcon } from "./Header";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error("Completa todos los campos antes de enviar.");
      return;
    }
    setLoading(true);
    // MOCK: simulate network
    setTimeout(() => {
      // Save to localStorage as mock persistence
      const stored = JSON.parse(localStorage.getItem("pjs_messages") || "[]");
      stored.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem("pjs_messages", JSON.stringify(stored));
      setLoading(false);
      setForm({ name: "", email: "", message: "" });
      toast.success("¡Mensaje enviado! Te contactaré pronto.");
    }, 900);
  };

  return (
    <section id="contactame" className="relative py-24 md:py-32 overflow-hidden">
      {/* Vertical band */}
      <div
        aria-hidden
        className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-[30%] md:w-[24%] red-band"
      />

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10">
        <h2 className="font-display text-center text-5xl md:text-6xl font-bold tracking-[0.2em] text-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.5)] mb-14">
          CONTACTAME
        </h2>

        <div className="bg-white border-2 border-[#5c0410] rounded-3xl p-8 md:p-12 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Left: copy */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="font-display text-4xl md:text-5xl font-bold tracking-[0.1em] leading-[1.1] text-[#5c0410]">
                  TU<br />IMAGINALO,<br />YO LO CREO
                </h3>
                <p className="font-mono-soft text-[13px] uppercase leading-[1.9] tracking-[0.08em] text-[#2a0a10] mt-8 max-w-md">
                  {profile.contactDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-8 mt-10">
                <a
                  href={profile.instagramLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#5c0410] hover:text-[#a00a18]"
                >
                  <Instagram size={22} />
                  <span className="font-mono-soft text-sm uppercase tracking-[0.15em]">
                    {profile.instagram}
                  </span>
                </a>
                <a
                  href={profile.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#5c0410] hover:text-[#a00a18]"
                >
                  <WhatsAppIcon size={22} />
                  <span className="font-mono-soft text-sm uppercase tracking-[0.15em]">
                    {profile.whatsapp}
                  </span>
                </a>
              </div>
            </div>

            {/* Right: form on red panel */}
            <form
              onSubmit={handleSubmit}
              className="red-band rounded-2xl p-6 md:p-8 flex flex-col gap-5"
            >
              <input
                className="input-pill"
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Tu nombre"
                aria-label="Tu nombre"
              />
              <input
                className="input-pill"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Tu correo"
                aria-label="Tu correo"
              />
              <textarea
                className="textarea-pill"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder="Describeme tu idea..."
                aria-label="Describeme tu idea"
              />
              <button
                type="submit"
                disabled={loading}
                className="self-center md:self-end mt-2 rounded-2xl bg-[#2a0a3a] hover:bg-[#3b0e50] text-white font-mono-soft tracking-[0.2em] px-12 py-4 disabled:opacity-60"
              >
                {loading ? "ENVIANDO..." : "ENVIAR"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
