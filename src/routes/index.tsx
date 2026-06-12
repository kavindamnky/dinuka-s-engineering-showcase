import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Skills } from "@/components/portfolio/Skills";
import { Projects } from "@/components/portfolio/Projects";
import { Education } from "@/components/portfolio/Education";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dinuka Nirman — Mechatronics Engineer & 3D Artist" },
      {
        name: "description",
        content:
          "Portfolio of Dinuka Nirman — Mechatronics Engineering undergraduate, 3D artist, and designer building autonomous robotics and industrial automation systems.",
      },
      { property: "og:title", content: "Dinuka Nirman — Portfolio" },
      {
        property: "og:description",
        content: "Mechatronics engineering, autonomous robotics, and creative design.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Education />
       <Skills />
      <Contact />
      <footer className="border-t border-border py-8 px-6 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Dinuka Nirman. Crafted with engineering & care.
      </footer>
    </main>
  );
}
