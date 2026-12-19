import { useEffect, useRef, useState } from "react";
import type { Skill } from "@/lib/skills";

/** A skill's logo, or its initials if there is no logo or it fails to load. */
export function SkillLogo({ skill, size = 28 }: { skill: Skill; size?: number }) {
  const [failed, setFailed] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // A logo can fail before React hydrates and misses the error event,
  // so check once after mounting as well.
  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  if (!skill.logo || failed) {
    const initials = skill.name
      .replace(/[^A-Za-z0-9 ]/g, "")
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 3);
    return (
      <span
        aria-hidden
        style={{ width: size, height: size, fontSize: size * 0.38 }}
        className="flex items-center justify-center rounded-md bg-scan/15 font-mono font-semibold text-scan"
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      ref={imgRef}
      src={skill.logo}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className="object-contain"
    />
  );
}
