import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";
import { ScrollProvider } from "@/components/portfolio/ScrollContext";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dinuka Nirman, Mechatronics Engineer" },
      {
        name: "description",
        content:
          "Dinuka Nirman is a mechatronics engineering undergraduate at SLIIT who designs and builds autonomous robots, industrial safety systems and port-equipment automation.",
      },
      { property: "og:title", content: "Dinuka Nirman, Mechatronics Engineer" },
      {
        property: "og:description",
        content: "Autonomous robots, industrial safety systems and machine design.",
      },
      { property: "og:image", content: "/projects/campus/poster.webp" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ScrollProvider>
      <Navbar />
      <main className="min-h-screen bg-void text-text">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-line py-8 text-dim">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 text-[14px] sm:flex-row sm:justify-between sm:px-8">
          <span>© {new Date().getFullYear()} Dinuka Nirman</span>
          <span>Site built by Kavinda-dev</span>
        </div>
      </footer>
    </ScrollProvider>
  );
}
