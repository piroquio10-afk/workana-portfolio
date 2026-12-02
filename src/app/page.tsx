import { Footer } from "@/components/layout/Footer";
import { ScrollReveals } from "@/components/motion/ScrollReveals";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/contact/Contact";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { Hero } from "@/components/sections/hero/Hero";
import { MotionLab } from "@/components/sections/lab/MotionLab";
import { Marquee } from "@/components/sections/Marquee";
import { Projects } from "@/components/sections/projects/Projects";
import { ResumeBand } from "@/components/sections/ResumeBand";
import { Showcase } from "@/components/sections/showcase/Showcase";

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <Marquee />
        <Expertise />
        <Experience />
        <Showcase />
        <Projects />
        <MotionLab />
        <About />
        <ResumeBand />
        <Contact />
      </main>
      <Footer />
      <ScrollReveals />
    </>
  );
}
