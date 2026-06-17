const CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

// All skills in a flat list – displayed as two flowing rows of green logos
const SKILLS = [
  // Languages & Software
  { name: "Python", logo: `${CDN}/python/python-original.svg` },
  { name: "C++", logo: `${CDN}/cplusplus/cplusplus-original.svg` },
  { name: "MATLAB", logo: `${CDN}/matlab/matlab-original.svg` },
  { name: "ROS", logo: `${SI}/ros/ffffff` },
  { name: "Linux", logo: `${CDN}/linux/linux-original.svg` },
  // CAD & Engineering
  {
    name: "SolidWorks",
    logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/SolidWorks_Logo.svg",
  },
  { name: "Fusion 360", logo: `${SI}/autodesk/ffffff` },
  { name: "AutoCAD", logo: `${SI}/autocad/ffffff` },
  { name: "Arduino", logo: `${CDN}/arduino/arduino-original.svg` },
  { name: "Raspberry Pi", logo: `${CDN}/raspberrypi/raspberrypi-original.svg` },
  // Creative & Dev
  { name: "Blender", logo: `${CDN}/blender/blender-original.svg` },
  { name: "Unreal Engine", logo: `${CDN}/unrealengine/unrealengine-original.svg` },
  { name: "Photoshop", logo: `${CDN}/photoshop/photoshop-original.svg` },
  { name: "Premiere Pro", logo: `${CDN}/premierepro/premierepro-original.svg` },
  { name: "After Effects", logo: `${CDN}/aftereffects/aftereffects-original.svg` },
  { name: "Illustrator", logo: `${CDN}/illustrator/illustrator-plain.svg` },
  { name: "GitHub", logo: `${CDN}/github/github-original.svg` },
  { name: "GitLab", logo: `${CDN}/gitlab/gitlab-original.svg` },
];

import { useScrollReveal } from "./useScrollReveal";

export function Skills() {
  const { ref, className } = useScrollReveal(0.12);

  return (
    <section
      ref={ref}
      id="skills"
      className={`relative bg-black py-24 px-6 md:px-16 overflow-hidden ${className}`}
    >
      {/* Glow blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="inline-flex items-center gap-3 text-emerald-400 text-xs font-semibold uppercase tracking-[0.25em] mb-6 reveal-item delay-100">
          <span className="inline-block w-8 h-px bg-emerald-400" />
          Toolkit
          <span className="inline-block w-8 h-px bg-emerald-400" />
        </p>

        {/* Title */}
        <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight leading-tight mb-16 reveal-item delay-200">
          TECHNICAL <span className="text-emerald-400">SKILLS.</span>
        </h2>

        {/* Flat logo grid — all emerald green */}
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-10">
          {SKILLS.map((s, index) => (
            <div
              key={s.name}
              className="group flex flex-col items-center gap-3 reveal-item-zoom"
              style={{ transitionDelay: `${(index % 8) * 60 + 200}ms` }}
              title={s.name}
            >
              <img
                src={s.logo}
                alt={s.name}
                className="w-12 h-12 object-contain opacity-80"
                onError={(e) => {
                  const img = e.target as HTMLImageElement;
                  img.style.display = "none";
                  const span = document.createElement("span");
                  span.textContent = s.name.slice(0, 3).toUpperCase();
                  span.style.cssText =
                    "font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);width:48px;height:48px;display:flex;align-items:center;justify-content:center";
                  img.parentElement?.insertBefore(span, img);
                }}
              />
              <span className="text-[10px] font-medium text-zinc-500 tracking-wide uppercase">
                {s.name}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="flex items-center justify-center gap-2 pt-16 reveal-item delay-500">
          <div className="w-10 h-px bg-emerald-500" />
          <div className="w-3 h-px bg-emerald-500/50" />
          <div className="w-1.5 h-px bg-emerald-500/30" />
        </div>
      </div>
    </section>
  );
}
