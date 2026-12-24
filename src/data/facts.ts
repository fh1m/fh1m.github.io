/**
 * Facts: the one source of truth for the site, the /cv page and the CV PDF.
 * Every entry says where it came from. If a claim can't name a source, it
 * doesn't ship.
 *
 * Sources:
 *   cv26   = the 2026 CV PDF (main branch, static/fahim-faisal-cv.pdf)
 *   arati = https://compasless.github.io/arati_ws/ (RoboSub records read from RoboNation score sheets)
 *   repo   = the named GitHub repository
 *   user   = Fahim's direct rebuild clarifications, including the September 2026 departure (24 December 2026)
 */

export const person = {
  name: "Fahim Faisal",
  fullName: "Muhammad Fahim Faisal",
  handle: "fh1m",
  email: "fh1m.faisal.work@gmail.com",
  github: "https://github.com/fh1m",
  linkedin: "https://www.linkedin.com/in/fahim-faisal-10615322a/" as string | null, // as listed on bracuduburi.com/team/2026
  place: "Dhaka, Bangladesh",
  line: "Autonomy engineer: perception, control and the firmware between them.",
  source: "cv26",
} as const;

export interface Education {
  org: string;
  degree: string;
  dates: string;
  note?: string;
  current?: boolean;
  source: string;
}

export const education: Education[] = [
  { org: "United International University (UIU)", degree: "B.Sc. Computer Science and Engineering", dates: "Fall 2026 – present", current: true, source: "user" },
];

export interface Role {
  org: string;
  title: string;
  dates: string;
  url?: string;
  points: string[];
  source: string;
}

/** Dated inference-call sharing bench, not camera/ROS throughput or detection accuracy. */
export const hailoSharing = {
  date: "2026-11-19",
  durationS: 15,
  requestedDetectorHz: 30,
  requestedXfeatHz: 3,
  measuredForwardHz: 30.1,
  measuredDownwardHz: 30.1,
  measuredXfeatHz: 3.1,
  input: "one repeated downward frame",
  source: "https://github.com/Compasless/arati_ws/blob/c957ba915e6f0574eff244c3e27eca42fa5fae9a/.claude/context/measured-bars.md?plain=1#L8603-L8673",
} as const;

/** December 18 field record, not a cumulative live counter or competition result. */
export const aratiWater = {
  href: "/notes/arati-water-tests/",
  image: "/media/arati/sauvc-pool.webp",
  imageAlt: "Arati in the pool in the public SAUVC pre-qualification film, December 2026",
  video: "/media/arati/sauvc-pool.mp4",
  date: "2026-12-18",
  untetheredSeconds: 31.9,
  routeRuns: 5,
  thrusters: 7,
  controlHz: 500,
} as const;

export const roles: Role[] = [
  {
    org: "BRACU Duburi", title: "Former Engineering Team Lead · previously Sub-Team Lead, AI & Machine Vision", dates: "Sep 2023 – Sep 2026", url: "https://bracuduburi.com/robosub/2026",
    points: [
      "Led engineering for the 2026 RoboSub campaign: 8th of 58 teams, best round 6,234 points.",
      "Rebuilt the AUV vision stack on modern CNN detectors with a custom dataset pipeline, domain-specific pretraining and source-free domain adaptation.",
      "Deployed detection on edge hardware for on-vehicle inference; built the team’s dev and deployment tooling.",
      "The 2026 two-vehicle design pairs Duburi 4.5 and Dubomini 2.0 with a shared ROS 2 stack and an in-house inter-vehicle link; YOLO26 replaced YOLOv11 for NMS-free inference on a Jetson Orin Nano.",
      "Co-author of the team’s Technical Design Reports for RoboSub 2025 and 2026.",
    ],
    source: "cv26, arati, user",
  },
  {
    org: "Compasless", title: "Co-founder, with Rakibul Islam · autonomy for Arati, our underwater robot", dates: "Arati since Apr 2026", url: "https://github.com/Compasless/arati_ws",
    points: [
      "Wrote the open-source ROS 2 autonomy stack (MIT): perception, estimation and a mission language over MAVLink to a 500 Hz control board.",
      "Ran the mission-to-thruster control path untethered in water in December 2026. Five runs of the video route completed on 18 December; Team Compasless submitted the film for SAUVC 2027 pre-qualification.",
      `One Hailo-8 held two ${hailoSharing.requestedDetectorHz} Hz detection networks plus ${hailoSharing.requestedXfeatHz} Hz XFeat in a ${hailoSharing.durationS} s repeated-frame bench (${hailoSharing.date}); not a live ROS or accuracy result.`,
      "Found and fixed a position hold that accepted a frozen camera as proof of holding still; covered by tests, not yet pool-tested.",
      "Building Durbin, a stereo camera that kept its two cameras in step for 86,456 exposures each in a twelve-minute bench run.",
      "Contributed Hengla depth control, SROT power telemetry and Bondor tooling to the hardware platform led by Rakibul Islam.",
    ],
    source: "arati, repo",
  },
  {
    org: "Dubotech", title: "Junior Autonomous Engineer", dates: "Oct 2025 – Feb 2026",
    points: ["Worked on custom sonar firmware and navigation software for deep-water monitoring.", "Maintained sonar-stack backends and started in-house documentation for internal tools."],
    source: "cv26, Resume_fh1m.md",
  },
  {
    org: "BRACU Mongol-Tori", title: "Contributor, Autonomous Subteam", dates: "Dec 2024 – May 2025",
    points: [
      "Inverse kinematics for a 2-DOF arm that types on a keyboard; a separate lightweight vision unit for alignment; custom OCR to tell keys apart.",
      "Built an in-house GUI and simulation environment for arm testing and calibration.",
      "Ran the dataset pipeline for URC 2025, where the team ranked in the global top 10.",
    ],
    source: "cv26",
  },
  {
    org: "Amateur Experimental Rocketry (AERD)", title: "Core Member · A&GNC, trajectory, parachute, procurement", dates: "Feb 2023 – Feb 2025",
    points: [
      "ROS 2 (Humble) data acquisition; flight control with Pixhawk and Betaflight; led V1 of an in-house flight computer for a monocopter UAV.",
      "VSLAM for GPS-denied navigation; trajectory prediction with RocketPy against real flight-test data.",
    ],
    source: "cv26",
  },
  {
    org: "BRACU Rocketry, LASSET Lab", title: "Controls & trajectory", dates: "Sep 2024 – Feb 2025",
    points: ["An in-house PID controller for a thrust-vector-control gimbal (2-axis), with a tracking GUI; the demo went to the Research Excellence Awards Initiative."],
    source: "cv26",
  },
  {
    org: "Thinkit Inc", title: "Web Development Intern", dates: "Mar 2021 – Jun 2021",
    points: ["Back-end work for a move to MongoDB; front-end bug fixes. The first code of mine that someone else depended on."],
    source: "cv26",
  },
  {
    org: "ICT Club, SOS Hermann Gmeiner College", title: "General Secretary", dates: "Jan 2022 – Sep 2022",
    points: ["Organised seminars and club programs; automated content management using the YouTube and Facebook APIs."],
    source: "Resume_fh1m.md",
  },
];

export interface Result {
  year: number;
  event: string;
  team: string;
  result: string;
  detail?: string;
  url?: string;
  source: string;
}

export const results: Result[] = [
  { year: 2026, event: "RoboSub 2026", team: "BRACU Duburi", result: "8th of 58 teams", detail: "Best round 6,234 points (semi-final 2). Two vehicles qualified for the semi-finals. Engineering lead.", url: "/work/duburi/", source: "arati, cv26" },
  { year: 2025, event: "RoboSub 2025", team: "BRACU Duburi", result: "8th of 58 teams, Entrepreneurship award", detail: "Best round 4,083 points (semi-final 1). Direct-qualified for the semi-finals. Vision sub-team lead.", url: "/work/duburi/", source: "arati, cv26" },
  { year: 2024, event: "RoboSub 2024", team: "BRACU Duburi", result: "Qualified for the semi-finals; did not travel", detail: "On the pre-qualification video and the technical design report. A national emergency kept the team from travelling. Vision sub-team.", url: "/notes/duburi/", source: "user" },
  { year: 2025, event: "University Rover Challenge 2025", team: "BRACU Mongol-Tori", result: "Global top 10, as reported by BRAC University", detail: "Autonomous subteam: typing arm, vision unit, dataset pipeline.", url: "/work/mongol-tori/", source: "cv26, bracu.ac.bd news" },
];

export const publications = [
  {
    title: "Color is Also Class Evidence: Re-evaluating Domain Generalization for Underwater Object Detection",
    authors: "T. M. Wasif Ishmam, Yaad Kamrul Bari, Muhammad Fahim Faisal, Md Khalilur Rhaman",
    venue: "OpenReview, 2025",
    url: "https://openreview.net/forum?id=qiFAySNAsW",
    source: "cv26",
  },
  {
    title: "E-Commerce Recommendation System Based on Demand Clues",
    authors: "I. N. Reeve, T. Alam, M. Rahman Munia, A. Atif Showmik, M. F. Faisal",
    venue: "Universe International Journal of Interdisciplinary Research, Vol. 4, Issue 11, 2024",
    url: "https://uijir.com/wp-content/uploads/2024/04/17.14.-E-COMMERCE-RECOMMENDATION-SYSTEM-BASED-ON-DEMAND-CLUES.pdf",
    source: "cv26",
  },
];

export const skills = {
  Languages: "Python, C, C++, Rust, TypeScript",
  "Robotics": "ROS 2, MAVLink, Nav2, Gazebo/ArduSub SITL, Pixhawk, ESP32, Jetson, Hailo-8",
  "Computer vision & machine learning": "PyTorch, OpenCV, YOLO, TensorRT, scikit-learn",
  "Embedded & hardware": "Arduino/AVR, ESP32, K210, KiCad, PCB design",
  Tools: "Linux (Arch), Git, Docker, Bash, Astro, Flask",
  source: "cv26, repos",
} as const;
