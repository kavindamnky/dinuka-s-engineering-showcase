import { Section } from "./Section";

export function About() {
  return (
    <section id="about" className="relative bg-black py-24 px-6 md:px-16 overflow-hidden">
      {/* Subtle emerald glow background */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        {/* Eyebrow label */}
        <p className="text-emerald-400 text-xs font-semibold uppercase tracking-[0.25em] mb-10 flex items-center gap-3">
          <span className="inline-block w-8 h-px bg-emerald-400" />
          About
        </p>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Left: Photo placeholder */}
          <div className="md:col-span-2">
            <div className="relative overflow-hidden border border-emerald-900/60 bg-zinc-900 aspect-[4/5] w-700 max-w-sm mt-28">
              {/* Use hosted CDN image; fallback hides image so SVG placeholder shows */}
              <img
                src="https://r2.fivemanage.com/sKmCaper4V0L7Y1FjfMDf/WhatsAppImage2026-05-28at12.00.58AM.jpeg"
                alt="Dinuka"
                className="w-full h-full object-cover  transition-all duration-700"
                onError={(e) => {
                  // Fallback placeholder if no image
                  (e.target as HTMLImageElement).style.display = "none";
                }}
              />
              {/* Placeholder shown when no image */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-700 gap-2">
                <svg
                  width="48"
                  height="48"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
                  />
                </svg>
                {/* no visible URL */}
              </div>
              {/* Emerald corner accent
              <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-emerald-500 rounded-tl-2xl" />
              <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-emerald-500 rounded-br-2xl" /> */}
            </div>
          </div>

          {/* Right: Text */}
          <div className="md:col-span-3 space-y-7">
            <h2 className="text-white text-3xl md:text-4xl font-bold tracking-tight leading-tight">
              HI! I'M <span className="text-emerald-400">DINUKA,</span>
            </h2>

            <div className="space-y-5 text-base md:text-lg leading-relaxed text-zinc-400">
              <p>
                A Mechatronics Engineer and 3D Artist with a strong passion for robotics,
                automation, and intelligent systems. I am currently completing my BSc Engineering
                (Hons) in Mechanical Engineering, specializing in Mechatronics at SLIIT. My work
                mainly revolves around the integration of intelligent control systems with robust
                mechanical design—especially in creating end-to-end solutions for autonomous
                navigation and industrial safety.
              </p>
              <p>
                Alongside my academic path, I've gained extensive hands-on experience in ROS-based
                autonomous robot navigation, embedded systems programming (STM32, ESP32), and custom
                PCB design. I love working at the intersection of hardware and software to build
                functional technologies that solve real-world challenges, utilizing tools like
                SolidWorks and Blender to bridge the gap between 3D prototyping and physical
                fabrication.
              </p>
              <p>
                Beyond my technical development, I am deeply involved in creative leadership,
                serving as the Media Chairperson for multiple professional student chapters
                (including IMechE and IESL) and holding a background as a Non-Commissioned Officer
                in the National Cadet Corps. Originally from Sri Lanka, I thrive in collaborative,
                multidisciplinary environments and am actively seeking new opportunities to drive
                innovation in smart automation and robotics.
              </p>
            </div>

            {/* Decorative divider */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-10 h-px bg-emerald-500" />
              <div className="w-3 h-px bg-emerald-500/50" />
              <div className="w-1.5 h-px bg-emerald-500/30" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
