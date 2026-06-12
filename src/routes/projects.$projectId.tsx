import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Cpu,
  Calendar,
  User,
  Github,
  Globe,
  Video,
  Image as ImageIcon,
  Compass,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { PROJECTS } from "@/lib/projectData";

export const Route = createFileRoute("/projects/$projectId")({
  head: (ctx) => {
    const projectId = ctx.params.projectId;
    const project = PROJECTS.find((p) => p.id === projectId);
    return {
      meta: [
        { title: project ? `${project.title} — Project Details` : "Project Not Found" },
        {
          name: "description",
          content: project ? project.shortDesc : "Project details page",
        },
      ],
    };
  },
  component: ProjectDetailComponent,
});

function ProjectDetailComponent() {
  const { projectId } = useParams({ from: "/projects/$projectId" });
  const project = PROJECTS.find((p) => p.id === projectId);
  const [activeImage, setActiveImage] = useState<string>("");

  useEffect(() => {
    if (project && project.images.length > 0) {
      setActiveImage(project.images[0]);
    }
  }, [project]);

  if (!project) {
    return (
      <main className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The project ID you are trying to view does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold transition hover:bg-primary-glow"
        >
          <ArrowLeft className="size-4" /> Go back Home
        </Link>
      </main>
    );
  }

  const handleClose = () => {
    try {
      window.close();
    } catch {
      window.location.href = "/";
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground font-sans antialiased pb-20 selection:bg-primary selection:text-primary-foreground">
      {/* Top Banner / Navigation */}
      <nav className="border-b border-border/40 bg-card/10 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={handleClose}
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-white transition group cursor-pointer"
          >
            <ArrowLeft className="size-4 group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </button>
          <div className="flex items-center gap-2 text-xs text-muted-foreground font-mono">
            <span>PROJECT</span>
            <span className="bg-primary/20 text-primary font-bold px-2 py-0.5 rounded-sm">
              {project.no}
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-12 pb-8 overflow-hidden bg-linear-to-b from-primary/5 to-transparent border-b border-border/20">
        <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-primary mb-4">
            <Compass className="size-3.5" /> {project.domain}
          </div>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-white leading-tight tracking-tight mb-6 max-w-4xl">
            {project.title}
          </h1>

          {/* Quick Meta Info Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-border/40 mt-8">
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider block font-medium">
                Role
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <User className="size-4 text-primary shrink-0" />
                <span>{project.role}</span>
              </div>
            </div>
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider block font-medium">
                Timeline
              </span>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <Calendar className="size-4 text-primary shrink-0" />
                <span>{project.timeline}</span>
              </div>
            </div>
            {project.client && (
              <div className="space-y-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wider block font-medium">
                  Client
                </span>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Cpu className="size-4 text-primary shrink-0" />
                  <span>{project.client}</span>
                </div>
              </div>
            )}
            <div className="space-y-1">
              <span className="text-xs text-muted-foreground uppercase tracking-wider block font-medium">
                Links
              </span>
              <div className="flex gap-3 text-sm font-semibold text-white">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary transition"
                  >
                    <Github className="size-4 shrink-0" />
                    <span>GitHub</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-muted-foreground hover:text-primary transition"
                  >
                    <Globe className="size-4 shrink-0" />
                    <span>Live</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Media & Tech Spec */}
          <div className="lg:col-span-7 space-y-10">
            {/* Visual Media Gallery */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold font-display uppercase tracking-wider flex items-center gap-2 border-b border-border/20 pb-3">
                <ImageIcon className="size-4.5 text-primary" /> Visual Gallery
              </h2>
              <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-border bg-zinc-950">
                <img
                  src={activeImage}
                  alt={project.title}
                  className="w-full h-full object-cover transition-all duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-black/60 backdrop-blur-md px-4 py-2.5 rounded-lg border border-white/5">
                  <p className="text-xs text-zinc-300 truncate">
                    {project.title} — Detail Snapshot
                  </p>
                </div>
              </div>

              {/* Thumbnail Selector */}
              {project.images.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {project.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative size-18 rounded-lg overflow-hidden border-2 cursor-pointer transition shrink-0 ${
                        activeImage === img
                          ? "border-primary scale-95"
                          : "border-border/60 hover:border-white/40"
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Video Player */}
            {project.videoUrl && (
              <div className="space-y-4 pt-4">
                <h2 className="text-lg font-bold font-display uppercase tracking-wider flex items-center gap-2 border-b border-border/20 pb-3">
                  <Video className="size-4.5 text-primary" /> Video Showcase
                </h2>
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-border bg-black shadow-xl">
                  <iframe
                    src={project.videoUrl}
                    title={`${project.title} Video Presentation`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Engineering Specifications (The detailing items) */}
            <div className="space-y-4 pt-4">
              <h2 className="text-lg font-bold font-display uppercase tracking-wider flex items-center gap-2 border-b border-border/20 pb-3">
                <FileText className="size-4.5 text-primary" /> Technical Specifications
              </h2>
              <div className="rounded-xl border border-border overflow-hidden bg-card/30 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-border bg-white/[0.02] text-xs font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                      <th className="px-5 py-3">Parameter</th>
                      <th className="px-5 py-3">Engineering Spec</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {Object.entries(project.specifications).map(([key, val]) => (
                      <tr key={key} className="hover:bg-white/[0.01] transition-colors">
                        <td className="px-5 py-3.5 font-medium text-white">{key}</td>
                        <td className="px-5 py-3.5 text-muted-foreground">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Descriptions & Tech Stack */}
          <div className="lg:col-span-5 space-y-10">
            {/* Overview / Long Description */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold font-display uppercase tracking-wider border-b border-border/20 pb-3">
                Project Overview
              </h2>
              <p className="text-zinc-300 leading-relaxed text-base">{project.longDesc}</p>
            </div>

            {/* Key Deliverables & Highlights */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold font-display uppercase tracking-wider border-b border-border/20 pb-3">
                Key Accomplishments
              </h2>
              <ul className="space-y-3">
                {project.points.map((pt, idx) => (
                  <li key={idx} className="flex gap-3 items-start text-sm text-zinc-400">
                    <CheckCircle2 className="size-5 text-primary shrink-0 mt-0.5" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-4">
              <h2 className="text-lg font-bold font-display uppercase tracking-wider border-b border-border/20 pb-3">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono font-semibold bg-primary-soft text-primary border border-primary/20 px-3 py-1.5 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Sticky Action Box */}
            <div className="rounded-2xl border border-primary/20 bg-linear-to-b from-primary/10 to-primary/0 p-6 space-y-4">
              <h3 className="font-semibold text-lg text-white">Interested in this project?</h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You can explore the codebase or contact Dinuka Nirman directly for custom
                engineering consultations or collaborative ventures.
              </p>
              <div className="flex flex-col gap-2 pt-2">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white text-black px-4 py-3 text-sm font-bold hover:bg-zinc-200 transition text-center"
                  >
                    <Github className="size-4" /> View GitHub Repository
                  </a>
                )}
                <button
                  onClick={handleClose}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-card/60 px-4 py-3 text-sm font-semibold hover:bg-card hover:border-white/20 transition cursor-pointer text-center text-white"
                >
                  Return to Main Page
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-6 border-t border-border/40 pt-8 mt-12 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Dinuka Nirman. All rights reserved. Specialized Mechatronic
        Systems Showcase.
      </footer>
    </main>
  );
}
