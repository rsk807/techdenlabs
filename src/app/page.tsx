import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AboutMentor from "@/components/AboutMentor";
import Domains from "@/components/Domains";
import Success from "@/components/Success";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackgroundParticles from "@/components/BackgroundParticles";

export default function Home() {
  return (
    <>
      <BackgroundParticles />
      <Header />
      <main className="flex-grow">
        <Hero />
        <About />
        <AboutMentor />
        <Domains />
        <Success />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
