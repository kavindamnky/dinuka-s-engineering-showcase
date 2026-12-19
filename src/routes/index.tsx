import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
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
          "Dinuka Nirman is a mechatronics engineering undergraduate at SLIIT who designs and builds autonomous robots, industrial sensor systems and mechanical parts.",
      },
      { property: "og:title", content: "Dinuka Nirman, Mechatronics Engineer" },
      {
        property: "og:description",
        content: "Autonomous robots, industrial safety systems and machine design.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <ScrollProvider>
      <Navbar />
      <main className="min-h-screen bg-background text-foreground">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <footer className="border-t border-paper/15 bg-ink py-8 text-paper/60">
        <div className="mx-auto flex max-w-6xl flex-col px-5 sm:px-8 gap-2 text-[14px] sm:flex-row sm:justify-between">
          <span>© {new Date().getFullYear()} Dinuka Nirman</span>
          <span>Site built by Kavinda-dev</span>
        </div>
      </footer>
    </ScrollProvider>
  );
}
