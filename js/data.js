/**
 * ============================================================================
 * Centralized Site Configuration — Junjie He
 * Edit ONLY this file to update content, links, or add publications later.
 * ============================================================================
 */
window.SITE_DATA = {
  profile: {
    name: "Junjie He",
    nativeName: "", // Optional: add Chinese name if desired
    role: "Ph.D. Student in Robotics and Autonomous Systems",
    affiliation:
      "The Hong Kong University of Science and Technology (Guangzhou)",
    avatar: "assets/avatar.jpg",
    email: "jhe724@connect.hkust-gz.edu.cn",
    bio: [
      'I am a Ph.D. student in Robotics and Autonomous Systems at <a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener">The Hong Kong University of Science and Technology (Guangzhou)</a>, supervised by Prof. Haoang Li. Previously, I received my Master\'s degree in Electronic Information from the College of Artificial Intelligence at <a href="https://www.xjtu.edu.cn/" target="_blank" rel="noopener">Xi\'an Jiaotong University</a> (top 3%) and my Bachelor\'s degree in Automation from <a href="https://www.gdut.edu.cn/" target="_blank" rel="noopener">Guangdong University of Technology</a> (top 5%).',
      "My current research focuses on <strong>embodied pre-training grounded in general intelligence</strong>—building upon general-purpose foundation models to enable scalable embodied perception, reasoning, and control. Previously, I also worked extensively on 3D reconstruction, 3D Gaussian Splatting, and multi-sensor robotic SLAM, including collaborations with HKU MARS Lab and algorithm internships at Meituan and SenseTime.",
      "I welcome discussions and collaborations on embodied pre-training, foundation models, and robotics—feel free to reach out via email.",
    ],
    interests: [
      "Embodied Pre-training",
      "General-Purpose Foundation Models",
      "VLA",
      "World Models",
    ],
    socials: [
      { label: "Email", type: "email", value: "jhe724@connect.hkust-gz.edu.cn" },
      { label: "Google Scholar", type: "scholar", url: "https://scholar.google.com/citations?user=XfI8K5MAAAAJ" },
      { label: "GitHub", type: "github", url: "https://github.com/JJho1314" },
      // Uncomment the line below after placing your resume at assets/cv.pdf
      // { label: "CV", type: "cv", url: "assets/cv.pdf" },
    ],
  },

  news: {
    initialVisible: 5,
    items: [
      {
        date: "2026-02",
        text: "Started my Ph.D. in Robotics and Autonomous Systems at <strong>HKUST(GZ)</strong>, focusing on embodied pre-training grounded in general intelligence.",
      },
      {
        date: "2025-06",
        text: "Graduated from <strong>Xi'an Jiaotong University</strong> with a Master's degree in Electronic Information (GPA 4.0/5.0, Top 3%).",
      },
      {
        date: "2024-05",
        text: "Joined <strong>Meituan</strong> (Shenzhen) as a 3D Reconstruction Algorithm Intern.",
      },
      {
        date: "2024-02",
        text: "Joined <strong>HKUST(GZ)</strong> as a Research Assistant under Prof. Haoang Li, working on dynamic 3D scene generation.",
      },
      {
        date: "2023-11",
        text: "Awarded <strong>First Prize</strong> at the National Intelligent Vehicle Future Challenge (IVFC).",
      },
    ],
  },

  publications: {
    note: "",
    selfName: "Junjie He",
    // Displayed cleanly while `items` is empty; update the href with your Google Scholar URL
    emptyMessage:
      'For an up-to-date list of my publications, please visit my <a href="https://scholar.google.com/citations?user=XfI8K5MAAAAJ" target="_blank" rel="noopener noreferrer">Google Scholar</a> profile.',
    // Keep empty for now. Whenever you want to list papers on the page, uncomment the template below:
    items: [
      /*
      {
        title: "Paper Title",
        authors: ["Junjie He*", "Co-Author A*", "Haoang Li"],
        venue: "Conference or Journal Name",
        year: 2026,
        selected: true,
        award: "", // e.g. "Oral" or "Spotlight"
        thumbnail: "", // optional: "assets/papers/demo.png"
        links: [
          { label: "arXiv", url: "https://arxiv.org/" },
          { label: "Code", url: "https://github.com/" },
        ],
        abstract: "Concise paper abstract here.",
        bibtex: `@inproceedings{he2026example,\n  title={Paper Title},\n  author={He, Junjie},\n  year={2026}\n}`,
      },
      */
    ],
  },

  projects: [
    {
      title: "Visual-Linguistic Parallel Reasoning for VLA",
      meta: "HKUST(GZ) · Supervised by Prof. Haoang Li · Dec. 2025 – Mar. 2026",
      description:
        "Designed a visual-linguistic Chain-of-Thought paradigm endowing VLA models with both low-level spatial perception and high-level logical planning, using parallel single-step inference to bypass slow autoregressive CoT decoding.",
      tags: ["VLA", "Parallel CoT", "Embodied AI"],
      links: [],
    },
    {
      title: "Dynamic 3D Scene Generation from Sparse Views",
      meta: "Research Assistant, HKUST(GZ) · Supervised by Prof. Haoang Li · Feb. 2024 – Jul. 2025",
      description:
        "Investigated spatio-temporal consistent dynamic 3D scene reconstruction and novel-view video rendering from highly sparse image inputs with limited geometry and motion cues.",
      tags: ["Dynamic 3D", "Sparse Views", "Novel View Synthesis"],
      links: [],
    },
    {
      title: "LiDAR-Inertial-Visual Odometry & Gaussian Mapping",
      meta: "Collaboration with HKU MARS · Advised by Dr. Chunran Zheng · Aug. 2023 – Jan. 2024",
      description:
        "Built a Gaussian mapping pipeline leveraging high-precision colored point clouds and plane normals from LIV odometry without COLMAP, and contributed to testing and open-sourcing an integrated handheld 3D reconstruction system.",
      tags: ["3DGS", "LIV Odometry", "3D Mapping"],
      links: [],
    },
    {
      title: "IVFC Autonomous Driving SLAM",
      meta: "SLAM Leader · National Intelligent Vehicle Future Challenge · Feb. 2024 – Jun. 2024",
      description:
        "Developed the SLAM system for the 'Discovery' autonomous vehicle, achieving over 10 km urban mapping in Changshu and stable localization throughout a two-hour GPS-denied autonomous driving mission.",
      tags: ["SLAM", "Autonomous Driving", "Localization"],
      links: [],
    },
    {
      title: "ROBOCON Multi-Robot Control Systems",
      meta: "Software Leader · 19th China University Robot Competition · Aug. 2019 – Oct. 2020",
      description:
        "Architected and debugged full-stack control software across three national robotics competitions, coordinating two collaborative robots to achieve First Prize (3rd in China).",
      tags: ["Robotics", "Control Systems", "C++"],
      links: [],
    },
  ],

  education: [
    {
      org: "The Hong Kong University of Science and Technology (Guangzhou)",
      role: "Ph.D. in Robotics and Autonomous Systems",
      detail: "Research Focus: Embodied Pre-training Grounded in General Intelligence · Supervised by Prof. Haoang Li",
      period: "Spring 2026 – Sep 2029",
      location: "Guangzhou, China",
    },
    {
      org: "Xi'an Jiaotong University",
      role: "Master of Electronic Information · College of Artificial Intelligence",
      detail: "GPA: 4.0/5.0 (Rank 3%)",
      period: "Sep 2022 – Jun 2025",
      location: "Xi'an, China",
    },
    {
      org: "Guangdong University of Technology",
      role: "Bachelor of Automation · College of Automation",
      detail: "GPA: 3.8/5.0 (Rank 5%)",
      period: "Sep 2018 – Jun 2022",
      location: "Guangzhou, China",
    },
  ],

  experience: [
    {
      org: "The Hong Kong University of Science and Technology (Guangzhou)",
      role: "Research Assistant (Supervised by Prof. Haoang Li)",
      detail:
        "Worked on dynamic 3D scene generation from sparse views and motion-aware reconstruction.",
      period: "Feb 2024 – Jul 2025",
      location: "Guangzhou, China",
    },
    {
      org: "Meituan",
      role: "3D Reconstruction Algorithm Intern",
      detail:
        "Developed a hierarchical 3DGS framework with Level-of-Detail (LoD) support and block-wise training for large-scale real-time rendering, plus SAM-based dynamic object masking for UAV 3D reconstruction.",
      period: "May 2024 – Jul 2024",
      location: "Shenzhen, China",
    },
    {
      org: "HKU MARS Lab (Online Collaboration)",
      role: "Collaborating Researcher (Advised by Dr. Chunran Zheng)",
      detail:
        "Worked on LiDAR-Inertial-Visual Gaussian mapping and open-source handheld 3D reconstruction testing.",
      period: "Aug 2023 – Jan 2024",
      location: "Remote",
    },
    {
      org: "SenseTime",
      role: "Computer Vision Algorithm Intern",
      detail:
        "Maintained the Python/C++ visual pipeline for a chess-playing robot (board localization, segmentation, piece detection) and implemented INT8 quantization deployment on the RV1126 edge platform.",
      period: "Dec 2021 – Jul 2022",
      location: "Shenzhen, China",
    },
  ],

  honors: [
    "First Prize, The National Intelligent Vehicle Future Challenge (IVFC) — Nov 2023",
    "Third Prize, The 20th China University Robot Competition (ROBOCON) — Aug 2021",
    "Second Prize, China University Robot Competition (ROBOCON) Quadruped Robot Competition — Oct 2020",
    "First Prize (3rd in China), The 19th China University Robot Competition (ROBOCON) — Oct 2020",
  ],

  skills: [
    { label: "Languages", value: "Python, C++" },
    {
      label: "Frameworks & Tools",
      value: "PyTorch, Hugging Face Transformers, DeepSpeed, vLLM",
    },
    {
      label: "Research Areas",
      value: "Embodied Pre-training, General-Purpose Foundation Models, VLA, World Models, 3D Vision & SLAM",
    },
    { label: "English", value: "IELTS 6.5 (6.0)" },
  ],

  footer: {
    lastUpdated: "December 2026",
  },
};
