import React from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import About3D from "../components/About3D";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main className="relative">
        {/* Continuous central red band spanning all sections */}
        <div
          aria-hidden
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[24%] md:w-[22%] lg:w-[20%] red-band pointer-events-none"
        />
        <div className="relative">
          <Hero />
          <About3D />
          <Projects />
          <Contact />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
