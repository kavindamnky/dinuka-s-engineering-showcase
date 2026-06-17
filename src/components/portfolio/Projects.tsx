import { useState, useEffect } from "react";
import { Section } from "./Section";
import {
  Cpu,
  Calendar,
  User,
  Globe,
  Video,
  Image as ImageIcon,
  CheckCircle2,
  FileText,
  X,
  Compass,
  Clock,
} from "lucide-react";
import { PROJECTS, Project } from "@/lib/projectData";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const getProjectBadges = (id: string) => {
  switch (id) {
    case "gas-smoke-detection":
      return {
        badge1: { text: "IoT", style: "bg-emerald-950/60 text-emerald-400 border-emerald-500/30" },
        badge2: { text: "Safety", style: "bg-blue-950/60 text-blue-400 border-blue-500/30" },
        rightBadge: "Industry Collab",
      };
    case "autonomous-micromouse":
      return {
        badge1: { text: "Robotics", style: "bg-red-950/60 text-red-400 border-red-500/30" },
        badge2: { text: "Pathfinding", style: "bg-blue-950/60 text-blue-400 border-blue-500/30" },
        rightBadge: "Solo Project",
      };
    case "campus-navigation-robot":
      return {
        badge1: { text: "ROS2", style: "bg-blue-950/60 text-blue-400 border-blue-500/30" },
        badge2: {
          text: "LiDAR",
          style: "bg-emerald-950/60 text-emerald-400 border-emerald-500/30",
        },
        rightBadge: "Team Project",
      };
    case "wall-following-robot-dispenser":
    default:
      return {
        badge1: {
          text: "Mechatronics",
          style: "bg-amber-950/60 text-amber-400 border-amber-500/30",
        },
        badge2: {
          text: "Hardware",
          style: "bg-emerald-950/60 text-emerald-400 border-emerald-500/30",
        },
        rightBadge: "Academic Project",
      };
  }
};

const getProjectDurationText = (id: string) => {
  switch (id) {
    case "gas-smoke-detection":
      return "4 months";
    case "autonomous-micromouse":
      return "3 months";
    case "campus-navigation-robot":
      return "3 months";
    case "wall-following-robot-dispenser":
    default:
      return "4 months";
  }
};

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <Section id="projects" eyebrow="Selected Work" title="Projects.">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {PROJECTS.map((p, index) => {
          const badges = getProjectBadges(p.id);
          const duration = getProjectDurationText(p.id);

          return (
            <article
              key={p.no}
              onClick={() => setSelectedProject(p)}
              className="group cursor-pointer rounded-2xl border border-border/40 bg-card/45 backdrop-blur-xs overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 hover:border-primary/40 flex flex-col justify-between reveal-item"
              style={{ transitionDelay: `${(index + 1) * 150}ms` }}
            >
              {/* Top Image Thumbnail Area */}
              <div className="relative w-full aspect-video overflow-hidden border-b border-border/20 bg-zinc-950">
                <img
                  src={p.images[0]}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Overlay Dark Gradient on bottom of thumbnail */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

                {/* Left Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${badges.badge1.style}`}
                  >
                    {badges.badge1.text}
                  </span>
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded border ${badges.badge2.style}`}
                  >
                    {badges.badge2.text}
                  </span>
                </div>

                {/* Right Badge */}
                <div className="absolute top-4 right-4">
                  <span className="bg-black/75 text-zinc-300 text-[10px] font-semibold tracking-wide px-2.5 py-0.5 rounded border border-white/5 backdrop-blur-xs">
                    {badges.rightBadge}
                  </span>
                </div>
              </div>

              {/* Bottom Card Content Area */}
              <div className="p-6 sm:p-7 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  {/* Title */}
                  <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight group-hover:text-primary transition-colors duration-300 uppercase">
                    {p.title}
                  </h3>

                  {/* Short Description */}
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                    {p.shortDesc}
                  </p>

                  {/* Highlights section (styled like Mock) */}
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] font-bold text-red-500 uppercase tracking-widest block">
                      KEY OUTCOMES
                    </span>
                    <ul className="space-y-1.5 text-xs text-zinc-400">
                      {p.points.slice(0, 2).map((pt, idx) => (
                        <li key={idx} className="flex gap-2 items-start">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-sky-400" />
                          <span className="leading-tight">{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Footer Section */}
                <div className="border-t border-border/20 pt-4 flex items-center justify-between mt-4">
                  {/* Left duration estimation */}
                  <div className="flex items-center gap-1.5 text-zinc-500 text-xs">
                    <Clock className="size-3.5 text-zinc-500" />
                    <span>{duration}</span>
                  </div>

                  {/* Right Action button */}
                  <button className="inline-flex items-center gap-1 border border-primary/40 text-primary text-xs font-bold px-4 py-2 rounded-lg transition-all duration-300 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                    <span>View Details</span>
                    <span className="group-hover:translate-x-0.5 transition-transform duration-300">
                      →
                    </span>
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dynamic Project Details Dialog Modal */}
      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => !open && setSelectedProject(null)}
      >
        <DialogContent className="max-w-5xl w-[95vw] max-h-[92vh] overflow-y-auto bg-card border border-border/60 rounded-2xl p-0 gap-0 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent text-foreground">
          {selectedProject && (
            <ProjectDetailModalContent
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function ProjectDetailModalContent({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  const [activeMediaIndex, setActiveMediaIndex] = useState<number>(0);

  // Combine video and images into a single list
  const mediaItems = [
    ...(project.videoUrl ? [{ type: "video", url: project.videoUrl }] : []),
    ...project.images.map((img) => ({ type: "image", url: img })),
  ];

  // Reset selected media index when project changes
  useEffect(() => {
    setActiveMediaIndex(0);
  }, [project]);

  return (
    <div className="relative pb-16 font-sans select-text">
      {/* Top Banner / Header (Styled inside the Modal) */}
      <header className="relative pt-10 pb-6 px-6 sm:px-8 border-b border-border/40 bg-linear-to-b from-primary/5 to-transparent">
        {/* Close button in header */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:text-white hover:bg-white/5 transition duration-200 cursor-pointer"
          aria-label="Close details"
        >
          <X className="size-5" />
        </button>

        <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          <Compass className="size-3.5" /> {project.domain}
        </div>

        {/* Accessible Dialog Title & Description */}
        <DialogTitle className="font-display font-extrabold text-2xl sm:text-3xl md:text-4xl text-white leading-tight tracking-tight mb-4 pr-10">
          {project.title}
        </DialogTitle>

        <DialogDescription className="sr-only">{project.shortDesc}</DialogDescription>

        {/* Quick Meta Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border/30 mt-6 text-xs sm:text-sm">
          <div className="space-y-0.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider block font-medium">
              Role
            </span>
            <div className="flex items-center gap-1.5 font-semibold text-white">
              <User className="size-3.5 text-primary shrink-0" />
              <span className="truncate">{project.role}</span>
            </div>
          </div>
          <div className="space-y-0.5">
            <span className="text-[10px] text-muted-foreground uppercase tracking-wider block font-medium">
              Timeline
            </span>
            <div className="flex items-center gap-1.5 font-semibold text-white">
              <Calendar className="size-3.5 text-primary shrink-0" />
              <span>{project.timeline}</span>
            </div>
          </div>
          {project.client && (
            <div className="space-y-0.5">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider block font-medium">
                Client
              </span>
              <div className="flex items-center gap-1.5 font-semibold text-white">
                <Cpu className="size-3.5 text-primary shrink-0" />
                <span className="truncate">{project.client}</span>
              </div>
            </div>
          )}
          {project.liveUrl && (
            <div className="space-y-0.5">
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider block font-medium">
                Links
              </span>
              <div className="flex gap-3 font-semibold text-white pt-0.5">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-muted-foreground hover:text-primary transition"
                >
                  <Globe className="size-3.5 shrink-0" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Grid Content */}
      <div className="px-6 sm:px-8 py-8">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Unified Media Section & Tech Spec */}
          <div className="lg:col-span-7 space-y-8">
            {/* Unified Media Gallery */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white flex items-center gap-2 border-b border-border/20 pb-2">
                <ImageIcon className="size-4 text-primary" /> Media
              </h4>

              {/* Media Viewport */}
              <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-zinc-950 shadow-lg">
                {mediaItems[activeMediaIndex]?.type === "video" ? (
                  <iframe
                    src={mediaItems[activeMediaIndex].url}
                    title={`${project.title} Video Showcase`}
                    className="absolute inset-0 w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <img
                    src={mediaItems[activeMediaIndex]?.url}
                    alt={`${project.title} screenshot`}
                    className="w-full h-full object-cover transition-all duration-300 animate-fade-in"
                  />
                )}
                {mediaItems[activeMediaIndex]?.type === "image" && (
                  <div className="absolute bottom-3 left-3 right-3 bg-black/70 backdrop-blur-xs px-3 py-2 rounded-md border border-white/5">
                    <p className="text-[11px] text-zinc-300 truncate">
                      {project.title} — Detail Snapshot
                    </p>
                  </div>
                )}
              </div>

              {/* Unified Media Thumbnails Drawer */}
              {mediaItems.length > 1 && (
                <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                  {mediaItems.map((item, idx) => {
                    const isVideo = item.type === "video";
                    return (
                      <button
                        key={idx}
                        onClick={() => setActiveMediaIndex(idx)}
                        className={`relative size-14 rounded-md overflow-hidden border cursor-pointer transition-all duration-200 shrink-0 ${
                          activeMediaIndex === idx
                            ? "border-primary scale-95 ring-2 ring-primary/20"
                            : "border-border/60 hover:border-white/40"
                        }`}
                      >
                        {isVideo ? (
                          <div className="relative w-full h-full bg-zinc-900 flex items-center justify-center">
                            {project.images.length > 0 && (
                              <img
                                src={project.images[0]}
                                alt="video thumbnail preview"
                                className="absolute inset-0 w-full h-full object-cover opacity-40"
                              />
                            )}
                            <div className="absolute inset-0 bg-black/50" />
                            <Video className="size-5 text-primary relative z-10 animate-pulse" />
                          </div>
                        ) : (
                          <img
                            src={item.url}
                            alt={`screenshot thumbnail ${idx}`}
                            className="w-full h-full object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Engineering Specifications */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white flex items-center gap-2 border-b border-border/20 pb-2">
                <FileText className="size-4 text-primary" /> Technical Specifications
              </h4>
              <div className="rounded-xl border border-border overflow-hidden bg-card/30 backdrop-blur-xs">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-border bg-white/[0.02] text-[10px] font-semibold uppercase tracking-wider text-muted-foreground font-mono">
                      <th className="px-4 py-2.5">Parameter</th>
                      <th className="px-4 py-2.5">Engineering Spec</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60 text-xs">
                    {Object.entries(project.specifications).map(([key, val]) => (
                      <tr key={key} className="hover:bg-white/[0.01] transition-colors">
                        <td className="px-4 py-3 font-semibold text-white">{key}</td>
                        <td className="px-4 py-3 text-muted-foreground leading-relaxed">{val}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Right Column: Descriptions & Tech Stack */}
          <div className="lg:col-span-5 space-y-8">
            {/* Overview */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white border-b border-border/20 pb-2">
                Project Overview
              </h4>
              <p className="text-zinc-300 leading-relaxed text-sm">{project.longDesc}</p>
            </div>

            {/* Key Deliverables & Highlights */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white border-b border-border/20 pb-2">
                Key Accomplishments
              </h4>
              <ul className="space-y-2.5">
                {project.points.map((pt, idx) => (
                  <li
                    key={idx}
                    className="flex gap-2.5 items-start text-xs sm:text-sm text-zinc-400"
                  >
                    <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
                    <span className="leading-normal">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack Tags */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold font-display uppercase tracking-widest text-white border-b border-border/20 pb-2">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-[10px] sm:text-xs font-mono font-semibold bg-primary-soft text-primary border border-primary/20 px-2.5 py-1 rounded-md"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Sticky Action Box */}
            <div className="rounded-xl border border-primary/20 bg-linear-to-b from-primary/10 to-primary/0 p-5 space-y-3">
              <h5 className="font-semibold text-sm text-white">Interested in this project?</h5>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                You can contact Dinuka Nirman directly for custom engineering consultations.
              </p>
              <div className="flex flex-col gap-2 pt-1 text-xs">
                <button
                  onClick={onClose}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card/60 px-4 py-2.5 font-semibold hover:bg-card hover:border-white/20 transition cursor-pointer text-center text-white"
                >
                  Close Specification Modal
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
