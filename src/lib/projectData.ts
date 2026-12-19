export interface ProjectSpec {
  [key: string]: string;
}

export interface Milestone {
  label: string;
  status: "done" | "active" | "next";
  /** When it was done, or when it is planned. */
  when?: string;
  detail?: string;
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
  /** "contain" shows whole images on white (drawings, renders). Photos default to cropping. */
  imageFit?: "cover" | "contain";
  /** Caption shown under the main video. */
  videoCaption?: string;
  /** Set for work that is still going on. Finished projects leave it out. */
  progress?: {
    /** When this progress was last brought up to date. */
    updated: string;
    /** What is happening right now, in one sentence. */
    now: string;
    milestones: Milestone[];
  };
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
    id: "cdp-brachiating-robot",
    no: "04",
    title: "Brachiating Humanoid Arms (CDP)",
    domain: "Robot Design & Simulation",
    timeline: "Oct 2026 - present",
    role: "Arm mechanical design and simulation, team of three",
    context: "University team project, ongoing",
    shortDesc:
      "Four-joint RobStride arms for an ape-inspired humanoid that swings from bar to bar, designed in CAD and proven in MuJoCo before anything is cut.",
    longDesc:
      "Our Comprehensive Design Project at SLIIT is an ape-based humanoid whose arms must brachiate: swing, release, fly and catch the next bar. Each arm has four joints (shoulder pitch, shoulder yaw, elbow and wrist), all driven by RobStride quasi-direct-drive actuators, with dedicated bearing pairs so the actuators carry torque only. The links and actuators were sized with a planar swing study, then a full two-arm MuJoCo model was built from the CAD masses to plan a bar-to-bar transfer and report the loads at every joint. That simulation showed a four-joint arm cannot keep the body level in a one-hand hang, so the shoulders were canted 15 degrees inward and a passively rolling hook was designed. The arms-only rig is the fallback demo, and every part has to stay compatible with the full humanoid.",
    points: [
      "Sized 260 mm upper-arm and forearm links and the actuator set (RS03 shoulder, RS02 yaw and elbow, RS00 wrist) from a planar MuJoCo swing study.",
      "Designed the shoulder pitch module, a v3 shoulder-yaw module on a 61907 bearing pair and a compact plate elbow, with clean interference sweeps over the full joint ranges.",
      "Built a 3D two-arm MuJoCo model that plans a bar-to-bar transfer and reports six-axis loads at the hook, elbow, yaw and shoulder, plus a catch test.",
      "Ran a cant study: tilting both shoulders 15 degrees inward cut the shoulder torque peak from 60 to 21 N·m and the hook roll from up to 85 degrees to 13-14 degrees, with no joint saturating.",
      "Designed the torso frame with pitch hard stops at -30.5 and 250.5 degrees, and a passive-roll wrist hook with a sprung catch shoe that fits two hands on one bar.",
    ],
    techStack: [
      "MuJoCo",
      "Python",
      "Fusion 360",
      "SolidWorks",
      "RobStride RS00 / RS02 / RS03",
      "FE analysis",
      "Bearing and fatigue calculations",
    ],
    specifications: {
      "Joints per arm": "4: shoulder pitch, shoulder yaw, elbow, wrist",
      Actuators: "RobStride RS03 (shoulder pitch), RS02 (yaw, elbow), RS00 (wrist)",
      "Link lengths": "Upper arm 260 mm, forearm 260 mm",
      "Shoulder cant": "15 degrees inward on both pitch axes",
      "Design loads": "590 N arm tension (3 x body weight, 20 kg humanoid), 80 N·m yaw bending",
      "Moving arm mass": "4.63 kg per arm, 14.1 kg arms-only rig (simulated)",
      "Joint ranges": "Pitch -30 to 250 degrees, elbow 0 to 120 degrees",
      Hook: "Passive roll on a 10 mm pin, sprung catch shoe, 40 mm wide along the bar",
    },
    images: [
      "/projects/cdp/1.webp",
      "/projects/cdp/2.webp",
      "/projects/cdp/3.webp",
      "/projects/cdp/4.webp",
      "/projects/cdp/5.webp",
      "/projects/cdp/6.webp",
      "/projects/cdp/7.webp",
      "/projects/cdp/8.webp",
    ],
    cover: "/projects/cdp/1.webp",
    imageFit: "contain",
    loopUrl: "/projects/cdp/loop.mp4",
    videoCaption:
      "MuJoCo transfer before the cant study: a rigid hook (top) would need 42-72 N·m it cannot get from a round bar, and a free-rolling hook (bottom) lets the body tip sideways. The 15 degree shoulder cant fixes this.",
    progress: {
      updated: "Oct 2026",
      now: "Rechecking joint loads with the 15 degree cant before the parts are released for fabrication.",
      milestones: [
        {
          label: "Arm layout and actuator sizing",
          status: "done",
          when: "Oct 2026",
          detail: "Planar MuJoCo swing study set 260/260 mm links and the RobStride actuator set.",
        },
        {
          label: "Shoulder, yaw and elbow CAD",
          status: "done",
          when: "Oct 2026",
          detail:
            "Interference-free sweeps, hand-calc safety factor about 2, FE on the elbow plates.",
        },
        {
          label: "Full-arm simulation and cant study",
          status: "done",
          when: "Oct 2026",
          detail:
            "15 degree inward cant: shoulder peak 60 to 21 N·m, hook roll down to 13-14 degrees.",
        },
        {
          label: "Torso frame and pitch stops",
          status: "done",
          when: "Oct 2026",
          detail: "6 mm 6061 plates, corner blocks and hard stops at -30.5 and 250.5 degrees.",
        },
        {
          label: "Forearm, wrist and passive-roll hook",
          status: "done",
          when: "Oct 2026",
          detail: "Arm chain complete from shoulder to hook, at concept level.",
        },
        {
          label: "Load rechecks and FE on the torso plates",
          status: "active",
          detail: "Pitch module at 50 N·m tilt, elbow out-of-plane loads at 15 degree cant.",
        },
        {
          label: "Release parts for fabrication",
          status: "next",
          detail: "Cable routes, yaw stops, mirrored left-arm parts.",
        },
        { label: "Build and swing test the arms-only rig", status: "next" },
      ],
    },
  },
  {
    id: "brachiation-power-research",
    no: "05",
    title: "Supercapacitor Power for Brachiating Robots (Research)",
    domain: "Final-Year Research",
    timeline: "Nov 2026 - May 2027",
    role: "Researcher, supervised by Dr. Kumara Jayawickrama",
    context: "Final-year research project, ongoing",
    shortDesc:
      "A predictive controller that switches in a supercapacitor before a brachiating robot's motors pull the battery voltage down, and stores the energy of the swing.",
    longDesc:
      "Brachiating robots draw short bursts of power when they grasp, release and catch a bar. Each burst pulls the battery voltage down across its internal resistance, and the dip can reset motor drivers or trip battery protection. Published brachiation work treats energy as the swing's mechanical energy and never looks at the supply. My final-year research designs and evaluates, in simulation, a predictive switching controller: because the swing follows a planned trajectory, the controller can calculate the current the motors will need 50 to 100 ms ahead, using joint data carried over CAN-FD, and connect a supercapacitor to the bus before the sag begins. The same scheme sends braking current from the swing into the supercapacitor instead of the battery.",
    points: [
      "Reviewed and ranked 59 sources in a literature matrix; no published study covers more than three of the six elements this work combines.",
      "Narrowed a broad power-management topic, with my supervisor, to one measurable failure: bus voltage sag at grasp, release and catch.",
      "Set three objectives: quantify the sag, design a predictive switching controller, and add regenerative power management.",
      "Chose the open-source RicMonk robot as the data source, and a first hand calculation showed a 0.3 V sag for a small arm against about 2.3 V for a heavier arm, so a scaling study is built into the plan.",
      "Designed the plant model, controller structure and power arrangement, and verified the MATLAB Simscape toolchain against an analytical RC discharge.",
    ],
    techStack: [
      "MATLAB",
      "Simulink",
      "Simscape Electrical",
      "Simscape Multibody",
      "CAN-FD",
      "Supercapacitors",
      "Battery modelling",
    ],
    specifications: {
      Aim: "Keep the bus voltage within safe limits during grasp, release, catch and braking",
      Method:
        "Simulation: arm, motor, battery and supercapacitor model driven by published swing data",
      "Data source": "RicMonk open-source brachiation robot",
      "Example bus": "22 V (6 Li-ion cells), 65 mΩ supply resistance",
      "Control link": "CAN-FD joint data, 1 ms control cycle, 50-100 ms look-ahead",
      Hardware: "Supercapacitor bank with three switches: main, precharge and brake resistor",
      Supervisor: "Dr. Kumara Jayawickrama, SLIIT",
    },
    images: [
      "/projects/research/1.webp",
      "/projects/research/2.webp",
      "/projects/research/3.webp",
      "/projects/research/4.webp",
      "/projects/research/5.webp",
      "/projects/research/6.webp",
    ],
    cover: "/projects/research/1.webp",
    imageFit: "contain",
    report: {
      url: "/projects/research/proposal.pdf",
      title: "Initial research proposal and progress report",
      pages: 17,
      cover: "/projects/research/proposal-cover.webp",
      size: "0.8 MB",
    },
    progress: {
      updated: "Dec 2026",
      now: "Stage 1: building and checking the plant model of arm, motor, battery and power network.",
      milestones: [
        {
          label: "Literature review, gap and scope",
          status: "done",
          when: "Nov 2026",
          detail: "59 sources ranked; aim and three objectives fixed.",
        },
        {
          label: "Proposal report and presentation",
          status: "done",
          when: "Nov 2026",
        },
        {
          label: "Simulation toolchain verified",
          status: "done",
          when: "Nov 2026",
          detail: "Simscape RC discharge matched the analytical solution.",
        },
        {
          label: "Stage 1: plant model and block checks",
          status: "active",
          when: "Dec 2026 - Jan 2027",
        },
        { label: "Stage 1: sag quantified, scaling decision", status: "next", when: "Jan 2027" },
        {
          label: "Stage 2: predictor, switching logic and CAN-FD tests",
          status: "next",
          when: "Feb - Mar 2027",
        },
        {
          label: "Stage 3: regeneration rules and sensitivity study",
          status: "next",
          when: "Mar - Apr 2027",
        },
        { label: "Final report", status: "next", when: "May 2027" },
      ],
    },
  },
];
