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
      <main>
        <Hero />
        <About3D />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
