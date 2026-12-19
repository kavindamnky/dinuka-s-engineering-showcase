const DEV = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";
const SI = "https://cdn.simpleicons.org";

export interface Skill {
  name: string;
  /** Logo URL. Skills without one show their initials. */
  logo?: string;
  /** Words to look for in project tech stacks, to link skills to projects. */
  match?: string[];
}

export interface SkillGroup {
  name: string;
  blurb: string;
  skills: Skill[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: "Robotics and embedded",
    blurb: "Navigation stacks, microcontrollers and the boards that carry them.",
    skills: [
      { name: "ROS 2", logo: `${SI}/ros/ffffff`, match: ["ros"] },
      { name: "STM32", logo: `${SI}/stmicroelectronics/3CB4E6`, match: ["stm32"] },
      { name: "ESP32", logo: `${SI}/espressif/E7352C`, match: ["esp32"] },
      { name: "Arduino", logo: `${DEV}/arduino/arduino-original.svg`, match: ["arduino"] },
      {
        name: "Raspberry Pi",
        logo: `${DEV}/raspberrypi/raspberrypi-original.svg`,
        match: ["raspberry"],
      },
      { name: "Altium Designer", logo: `${SI}/altiumdesigner/A5915F`, match: ["altium", "pcb"] },
      { name: "Siemens PLC", logo: `${SI}/siemens/009999` },
    ],
  },
  {
    name: "Programming",
    blurb: "Firmware, control logic, analysis and tooling.",
    skills: [
      { name: "C++", logo: `${DEV}/cplusplus/cplusplus-original.svg`, match: ["c++"] },
      { name: "C", logo: `${DEV}/c/c-original.svg`, match: ["c / c++"] },
      { name: "Python", logo: `${DEV}/python/python-original.svg`, match: ["python"] },
      { name: "MATLAB", logo: `${DEV}/matlab/matlab-original.svg`, match: ["matlab"] },
      { name: "Linux", logo: `${DEV}/linux/linux-original.svg` },
      { name: "Git", logo: `${DEV}/git/git-original.svg` },
      { name: "GitHub", logo: `${SI}/github/ffffff` },
    ],
  },
  {
    name: "CAD and simulation",
    blurb: "Parts, assemblies and the models that prove them before fabrication.",
    skills: [
      {
        name: "SolidWorks",
        logo: "https://upload.wikimedia.org/wikipedia/commons/f/fd/SolidWorks_Logo.svg",
        match: ["solidworks"],
      },
      { name: "Fusion 360", logo: `${SI}/autodesk/ffffff`, match: ["fusion"] },
      { name: "AutoCAD", logo: `${SI}/autocad/E51050` },
      { name: "MuJoCo", match: ["mujoco"] },
      { name: "Simulink", match: ["simulink"] },
      { name: "Gazebo", match: ["gazebo"] },
      { name: "RViz2", match: ["rviz"] },
    ],
  },
  {
    name: "3D, motion and design",
    blurb: "Renders, title sequences and product visuals, also as freelance work.",
    skills: [
      { name: "Blender", logo: `${DEV}/blender/blender-original.svg` },
      { name: "Unreal Engine", logo: `${SI}/unrealengine/ffffff` },
      { name: "After Effects", logo: `${DEV}/aftereffects/aftereffects-original.svg` },
      { name: "Premiere Pro", logo: `${DEV}/premierepro/premierepro-original.svg` },
      { name: "Photoshop", logo: `${DEV}/photoshop/photoshop-original.svg` },
      { name: "Illustrator", logo: `${DEV}/illustrator/illustrator-plain.svg` },
    ],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.skills);
