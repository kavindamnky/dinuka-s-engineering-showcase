export interface ProjectSpec {
  [key: string]: string;
}

export interface Project {
  id: string;
  no: string;
  title: string;
  client?: string;
  domain: string;
  timeline: string;
  role: string;
  shortDesc: string;
  longDesc: string;
  points: string[];
  techStack: string[];
  specifications: ProjectSpec;
  images: string[];
  /** Card and share image. Defaults to the first image. */
  cover?: string;
  /** Short silent clip that plays on the project card. */
  loopUrl?: string;
  /** Full video: an .mp4 path or a YouTube embed URL. */
  videoUrl?: string;
  /** Project report or documentation, shown and downloadable on the project page. */
  report?: { url: string; title: string; pages?: number; cover?: string; size?: string };
  /** Context line on the card, e.g. "Industry project" or "University team project". */
  context: string;
  githubUrl?: string;
  liveUrl?: string;
}

export const PROJECTS: Project[] = [
  {
    id: "autonomous-campus-delivery-vending-robot",
    no: "01",
    title: "Autonomous Campus Delivery & Vending Robot",
    domain: "Mechatronic System Design",
    timeline: "Jan 2026",
    role: "Mechanical Designer & System Integrator",
    shortDesc:
      "A mobile autonomous robot designed to navigate university campus pathways, avoid obstacles, and dispense water bottles via mobile app payment.",
    longDesc:
      "Designed as the final project for ME3610 Design of Mechatronic Systems at SLIIT, this robot serves as a mobile vending and delivery platform capable of transporting and dispensing water bottles while navigating autonomously through campus pathways. The system integrates a ROS 2 navigation stack with SLAM-based mapping, a hybrid two-layer control architecture (Raspberry Pi 4B + ESP32), LiDAR and ultrasonic sensor fusion, and a DC gear motor-driven dispensing mechanism. The chassis was modelled in SolidWorks using SMC outer casing and Aluminium 1060 structural components, and validated through MATLAB/Simulink kinematic and dynamic simulations.",
    points: [
      "Designed the full robot chassis and dispensing mechanism in SolidWorks using Sheet Moulding Compound (SMC) outer casing and Aluminium 1060 structural frame.",
      "Implemented a two-layer control architecture: Raspberry Pi 4B running ROS 2 Humble for SLAM, path planning and navigation; ESP32 for real-time motor control and sensor interfacing.",
      "Developed a sensor fusion system combining an LD06 LiDAR (360°, 12m range) with five HY-SRF05 ultrasonic sensors for hybrid long-range and close-range obstacle avoidance.",
      "Derived and validated differential drive kinematic and dynamic models in MATLAB/Simulink, confirming a required motor torque of ~2.22 Nm per motor for a 25 kg robot.",
      "Simulated full autonomous navigation with SLAM mapping in Gazebo and RViz2, verifying collision-free path planning from start to goal through a warehouse environment.",
      "Integrated a mobile-app-triggered water bottle dispensing mechanism using a DC gear motor controlled by an L298N driver, with double-dispense prevention logic.",
    ],
    techStack: [
      "ROS 2 Humble",
      "Python",
      "C++",
      "Arduino IDE",
      "Raspberry Pi 4B",
      "ESP32",
      "LD06 LiDAR",
      "HY-SRF05 Ultrasonic",
      "AS5600 Magnetic Encoder",
      "BTS7960B Motor Driver",
      "L298N Motor Driver",
      "MATLAB",
      "Simulink",
      "Gazebo",
      "RViz2",
      "SolidWorks",
    ],
    specifications: {
      Dimensions: "500mm (L) × 320mm (W) × 520mm (H)",
      "Total Weight": "~17 kg (loaded)",
      "Payload Capacity": "5 kg",
      "Drive System": "Differential Drive — 2× 12V DC Wiper Motors, 6-inch wheels",
      "High-Level Controller": "Raspberry Pi 4 Model B (Quad-core ARM Cortex-A72, 4GB RAM, ROS 2)",
      "Low-Level Controller": "ESP32 (Dual-core, 240MHz, Arduino C/C++)",
      "Primary Sensor": "LD06 LiDAR — 360°, 0.02–12m range, 10Hz, UART",
      "Proximity Sensors":
        "5× HY-SRF05 Ultrasonic — 2cm–450cm, placed front-left, front-right, left, right, rear",
      Encoder: "AS5600 Magnetic Encoder — 12-bit, 4096 steps/rev, I²C",
      "Motor Drivers": "2× BTS7960B (43A, drive motors) + 1× L298N (vending motor)",
      Power: "12V 7.2Ah Lead-Acid Battery + Step-Down Buck Converter (12V → 5V, 12A/100W)",
      "Operating Speed": "1–3 m/s",
      "Operating Duration": "~0.5 hours",
      "Chassis Material": "SMC (outer casing) + Aluminium Alloy 1060 (frame)",
      Communication: "ESP32 ↔ Raspberry Pi via USB Serial; Mobile App ↔ Robot via Wi-Fi",
    },
    images: [
      "/projects/campus/1.webp",
      "/projects/campus/2.webp",
      "/projects/campus/3.webp",
      "/projects/campus/4.webp",
      "/projects/campus/5.webp",
      "/projects/campus/6.webp",
      "/projects/campus/7.webp",
      "/projects/campus/8.webp",
    ],
    videoUrl: "/projects/campus/demo.mp4",
    cover: "/projects/campus/poster.webp",
    loopUrl: "/projects/campus/loop.mp4",
    report: {
      url: "/projects/campus/report.pdf",
      title: "Final design report, ME3610 Design of Mechatronic Systems",
      pages: 73,
      cover: "/projects/campus/report-cover.webp",
      size: "3.9 MB",
    },
    context: "University team project",
    githubUrl: "https://github.com/dinukanirman/autonomous-campus-robot",
  },
  {
    id: "gas-smoke-detection",
    no: "02",
    title: "Industrial Gas & Smoke Detection System",
    client: "Macktiles Lanka (Pvt) Ltd",
    domain: "Industrial Safety & IoT",
    timeline: "Jun 2025 - Sep 2025",
    role: "Lead Embedded Systems & PCB Designer",
    shortDesc:
      "A high-reliability safety system deploying customized sensor boards and cellular alerts to safeguard industrial kiln facilities.",
    longDesc:
      "This project was developed for Macktiles Lanka to secure their industrial manufacturing floor. Operating in high-temperature environments, the system continuously monitors concentrations of combustible gases and smoke around kilns. It features dual alerting paths (local sounder and remote SMS) to ensure safety personnel are notified instantly in case of anomalies. Built around a custom two-layer PCB, the controller manages sensor calibration, noise filtering, and threshold adjustments via an on-board menu system.",
    points: [
      "Designed a robust custom 2-layer PCB optimized for noise immunity in electromagnetic industrial environments.",
      "Integrated ESP32 paired with MQ-6 (LPG) and MQ-2 (Smoke) sensors utilizing precision voltage dividers.",
      "Built a dual-path alarm: a local 120 dB industrial buzzer and 24 V warning light for staff nearby, plus SMS alerts to engineers through a SIM800L GSM module.",
      "Configured a local OLED-driven user interface allowing technicians to tune detection thresholds and calibrate sensors in real-time.",
    ],
    techStack: [
      "ESP32",
      "C++",
      "SIM800L",
      "OLED Display",
      "Altium Designer",
      "PCB Fabrication",
      "Sensors (MQ-2, MQ-6)",
    ],
    specifications: {
      Microcontroller: "ESP32-WROOM-32E (Dual-core XTensa 32-bit LX6)",
      "GSM/GPRS Module": "SIM800L Quad-band Cellular Module",
      Sensors: "MQ-2 (Combustible Gas & Smoke), MQ-6 (LPG & Isobutane)",
      "Local Output": "0.96-inch SSD1306 OLED, 120 dB industrial buzzer, 24 V warning light",
      "Power Supply": "Input: 230V AC; Output: 12V DC, 2A with built-in Step-down converters",
      "Firmware Stack": "FreeRTOS task management in Arduino C++ framework",
    },
    images: [
      "/projects/gas/1.webp",
      "/projects/gas/2.webp",
      "/projects/gas/3.webp",
      "/projects/gas/4.webp",
      "/projects/gas/5.webp",
    ],
    context: "Industry project, internship at Macktiles Lanka",
    githubUrl: "https://github.com/dinukanirman/industrial-gas-smoke-detection",
  },
  {
    id: "wall-following-robot-dispenser",
    no: "03",
    title: "Wall-Following Robot with Ball Dispenser",
    domain: "Mechatronic System Design",
    timeline: "Jan 2025",
    role: "Mechanical Designer & System Integrator",
    shortDesc:
      "An agile robot designed to navigate complex mazes while dropping marker spheres at precise location targets.",
    longDesc:
      "Designed as a project for the ME2610 Mechatronics Design Project at SLIIT, this robot completes a dual-task mission: navigating a grid maze to reach designated drop-zones, and depositing ping pong balls into containers at precise locations. The mechanical dispenser uses a stepper-driven carousel designed in SolidWorks and fabricated via 3D printing. The navigation relies on hardcoded step-calibrated motion sequences fed by Sharp IR proximity sensors, with an I2C LCD displaying real-time task status.",
    points: [
      "Designed a custom 3D-printed carousel-based ball dispenser driven by a 5V stepper motor via ULN2003 driver, modelled in SolidWorks.",
      "Developed an Arduino Mega control loop coordinating distance telemetry, step-calibrated turning, and ball dispense triggers.",
      "Integrated a 16×2 I2C LCD character screen displaying real-time task status and operational feedback during maze traversal.",
      "Modeled and assembled the entire robot chassis in SolidWorks, verifying clearance and weight distributions before fabrication.",
    ],
    techStack: [
      "Arduino Mega",
      "C / C++",
      "Stepper Motors",
      "NEMA17",
      "Sharp IR Sensors",
      "SolidWorks",
      "3D Printing (PLA)",
      "ULN2003",
      "L293D",
    ],
    specifications: {
      Microcontroller: "Arduino Mega 2560 (ATmega2560 @ 16MHz)",
      "Proximity Sensors": "2x Sharp IR GP2Y0A21 (10–80cm range)",
      "Drive Motors": "2x NEMA 17 Bipolar Stepper Motors (200 steps/rev) via L293D Shield",
      "Dispensation Drive": "5V Stepper Motor with ULN2003 Driver",
      "Chassis Material": "Custom fabricated chassis with 3D Printed PLA carousel dispenser",
      Feedback: "16×2 I2C LCD Display (0x27), Start/Stop Button",
      Battery: "12V LiPo Battery Pack with LM2596 Step-Down Buck Converter",
    },
    images: ["/projects/wall/1.webp", "/projects/wall/2.webp", "/projects/wall/3.webp"],
    context: "University team project, ME2610",
    githubUrl: "https://github.com/dinukanirman/wall-follower-dispenser",
  },
  {
    id: "autonomous-micromouse",
    no: "04",
    title: "Autonomous Micromouse Robot",
    domain: "Robotics & Navigation",
    timeline: "May 2024 - Aug 2024",
    role: "Robotics Programmer & Hardware Assembler",
    shortDesc:
      "A high-speed maze-solving robot utilizing Flood Fill algorithm, infrared distance sensors, and closed-loop motor control.",
    longDesc:
      "The Autonomous Micromouse is a specialized robot designed to solve a standard 16x16 maze in the shortest time possible. It utilizes a Flood Fill algorithm to dynamically map the coordinates, record walls, and compute the shortest paths. Equipped with miniature DC motors with high-resolution magnetic encoders, the robot employs closed-loop PID control to maintain straight trajectories and perform precise 90-degree pivot turns.",
    points: [
      "Implemented a dynamic Flood Fill pathfinding algorithm optimized for minimal RAM footprint on microcontrollers.",
      "Fused data from three infrared distance sensors and a 6-axis IMU to correct wall-relative position and orientation.",
      "Achieved high-speed maneuverability through custom motor encoders, resolving sub-millimeter positioning accuracy.",
      "Developed a custom lightweight chassis incorporating 3D printed components and carbon-fiber plates.",
    ],
    techStack: [
      "STM32 (ARM Cortex-M4)",
      "C / C++",
      "PID Control",
      "Flood Fill Algorithm",
      "IR Sensors",
      "Encoders",
      "MPU6050 IMU",
    ],
    specifications: {
      Microcontroller: "STM32F401 Black Pill (ARM Cortex-M4 @ 84MHz)",
      Sensors: "3x GP2Y0A21YK0F IR distance sensors, MPU6050 6-Axis Gyro/Accel",
      Motors: "2x N20 Micro Metal Gearmotors (100:1) with magnetic encoders",
      "Motor Driver": "TB6612FNG Dual H-Bridge Driver",
      "Power Source": "7.4V 2S LiPo battery (800mAh)",
      Weight: "180 grams (including battery)",
    },
    images: [
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&q=80&w=1200",
      "https://images.unsplash.com/photo-1517055720413-77a2702f583a?auto=format&fit=crop&q=80&w=1200",
    ],
    context: "Robotics project",
    // githubUrl: "https://github.com/dinukanirman/micromouse-solver"
  },
];
