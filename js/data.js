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
    avatar: "assets/avatar.jpg?v=2",
    email: "jhe724@connect.hkust-gz.edu.cn",
    bio: [
      'I am a Ph.D. student in Robotics and Autonomous Systems at <a href="https://www.hkust-gz.edu.cn/" target="_blank" rel="noopener">The Hong Kong University of Science and Technology (Guangzhou)</a>, supervised by Prof. Haoang Li. Previously, I received my Master\'s degree in Electronic Information from the College of Artificial Intelligence at <a href="https://www.xjtu.edu.cn/" target="_blank" rel="noopener">Xi\'an Jiaotong University</a> (top 3%) and my Bachelor\'s degree in Automation from <a href="https://www.gdut.edu.cn/" target="_blank" rel="noopener">Guangdong University of Technology</a> (top 5%).',
      "My current research focuses on <strong>Embodied Pre-training on Generalist Intelligence</strong>. Previously, I worked on 3D vision and autonomous driving.",
      "I welcome discussions and collaborations on embodied pre-training, generalist intelligence, and robotics—feel free to reach out via email.",
    ],
    interests: ["LLM", "Embodied AI"],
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
    // Leave empty to hide the News section (and its nav link) automatically.
    // Uncomment items below whenever you want to enable News:
    items: [
      /*
      {
        date: "2026-02",
        text: "Started my Ph.D. in Robotics and Autonomous Systems at <strong>HKUST(GZ)</strong>, focusing on Embodied Pre-training on Generalist Intelligence.",
      },
      */
    ],
  },

  publications: {
    note: "",
    selfName: "Junjie He",
    // Leave both `emptyMessage` and `items` empty to hide the Publications section (and its nav link).
    emptyMessage: "",
    // Whenever you want to list papers on the page, uncomment the template below:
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
      title:
        "EvoMem-VLA: State-Evolution Memory for Long-Horizon Robot Manipulation",
      authors: [
        "Yuheng Na*",
        "Zhide Zhong*",
        "Junjie He*",
        "Junfeng Li*",
        "Haodong Yan",
        "et al.",
      ],
      url: "https://yuhengna.github.io/EvoMem-VLA/",
      meta: "arXiv 2026 · Oct. 2026",
      description:
        "Constructed state-evolution memory via conditional delta tokenization to explicitly encode interaction-driven state changes across history, paired with task-adaptive subtask routing for long-horizon robot manipulation.",
      tags: ["Long-Horizon Manipulation", "VLA", "Memory"],
      links: [
        {
          label: "Project Page",
          url: "https://yuhengna.github.io/EvoMem-VLA/",
        },
        {
          label: "arXiv",
          url: "https://arxiv.org/abs/2610.05418",
        },
      ],
    },
    {
      title:
        "SG-WAM: Text-Grounded and Spatial-Aware Semantic Guidance for World-Action Models",
      authors: [
        "Junjie He*",
        "Junfeng Li*",
        "Zhide Zhong*",
        "Haodong Yan*",
        "Ruixin Li",
        "et al.",
      ],
      url: "https://arxiv.org/abs/2608.08839",
      meta: "arXiv 2026 · Aug. 2026",
      description:
        "Proposed a VLM-based semantic planner predicting text-grounded and spatial-aware semantic foresight to guide world-action models, improving instruction-following fidelity and manipulation precision in both video generation and action prediction.",
      tags: ["World-Action Models", "Semantic Guidance", "VLM Planner"],
      links: [
        {
          label: "arXiv",
          url: "https://arxiv.org/abs/2608.08839",
        },
      ],
    },
    {
      title:
        "DyPES-VLA: Learning Shared Dynamics Priors and Embodiment-Specific Control for Cross-Embodiment Manipulation",
      authors: [
        "Junfeng Li*",
        "Junjie He*",
        "Zhide Zhong*",
        "Yangyang Zheng*",
        "Pingyue Sheng",
        "et al.",
      ],
      url: "https://livfour.github.io/DyPES-VLA_RELEASE/",
      meta: "arXiv 2026 · Aug. 2026",
      description:
        "Proposed a cross-embodiment VLA framework combining future-prediction shared dynamics priors with an embodiment-specific Mixture-of-Experts action head, enabling generalist manipulation directly in each robot's native action space.",
      tags: ["Cross-Embodiment", "VLA", "MoE"],
      links: [
        {
          label: "Project Page",
          url: "https://livfour.github.io/DyPES-VLA_RELEASE/",
        },
        {
          label: "arXiv",
          url: "https://arxiv.org/abs/2608.06374",
        },
      ],
    },
    {
      title:
        "Robust-WAM: Bridging Generative Pretraining and Semantic Foresight in World-Action Models",
      authors: [
        "Haodong Yan*",
        "Junfeng Li*",
        "Junjie He*",
        "Zhide Zhong",
        "MingMing Yu",
        "et al.",
      ],
      url: "https://haodong-yan.github.io/robust-wam-project-page/",
      meta: "AAAI 2027 · Aug. 2026",
      description:
        "Proposed a lightweight alignment method bridging video generative pretraining with appearance-invariant semantic foresight in world-action models, improving robotic manipulation robustness under visual out-of-distribution shifts.",
      tags: ["World-Action Models", "Embodied Pre-training", "OOD Robustness"],
      links: [
        {
          label: "Project Page",
          url: "https://haodong-yan.github.io/robust-wam-project-page/",
        },
        {
          label: "GitHub",
          url: "https://github.com/Haodong-Yan/Robust-WAM-release",
        },
      ],
    },
    {
      title:
        "MobileWAM: Bridging World Action Models to Mobile Manipulation with Chain-of-Foresight",
      authors: [
        "Zehua Fan*",
        "Junjie He*",
        "Wenxuan Song*",
        "Xi Wang",
        "Wenqi Lyu",
        "et al.",
      ],
      url: "https://arxiv.org/abs/2608.04657",
      meta: "AAAI 2027 · Aug. 2026",
      description:
        "Introduced a mixture-of-transformers world action model for whole-body mobile manipulation, pairing a three-expert action head with Chain-of-Foresight supervision while maintaining policy-level inference cost.",
      tags: ["World-Action Models", "Mobile Manipulation", "Chain-of-Foresight"],
      links: [
        {
          label: "arXiv",
          url: "https://arxiv.org/abs/2608.04657",
        },
      ],
    },
    {
      title:
        "DualCoT-VLA: Visual-Linguistic Chain of Thought via Parallel Reasoning for Vision-Language-Action Models",
      authors: [
        "Zhide Zhong*",
        "Junfeng Li*",
        "Junjie He*",
        "Haodong Yan",
        "Xin Gong",
        "et al.",
      ],
      url: "https://livfour.github.io/DualCoT-VLA/",
      meta: "IROS 2026 · Dec. 2025 – Mar. 2026",
      description:
        "Designed a visual-linguistic Chain-of-Thought paradigm endowing VLA models with both low-level spatial perception and high-level logical planning, using parallel single-step inference to bypass slow autoregressive CoT decoding.",
      tags: ["VLA", "Parallel CoT", "Embodied AI"],
      links: [{ label: "Project Page", url: "https://livfour.github.io/DualCoT-VLA/" }],
    },
    {
      title:
        "SCSV: Spatial-Temporal Consistent Dynamic 3D Scene Generation from Sparse Views",
      authors: [
        "Junfeng Li*",
        "Junjie He*",
        "Wenjie Liu*",
        "Tianyu Huang",
        "Shunbo Zhou",
        "et al.",
      ],
      url: "https://ieeexplore.ieee.org/document/11433509/",
      meta: "IEEE TIP · Feb. 2024 – Jul. 2025",
      description:
        "Investigated spatio-temporal consistent dynamic 3D scene reconstruction and novel-view video rendering from highly sparse image inputs with limited geometry and motion cues.",
      tags: ["Dynamic 3D", "Sparse Views", "Novel View Synthesis"],
      links: [
        {
          label: "IEEE TIP",
          url: "https://ieeexplore.ieee.org/document/11433509/",
        },
      ],
    },
    {
      title:
        "LIV-GaussMap: LiDAR-Inertial-Visual Fusion for Real-Time 3D Radiance Field Map Rendering",
      authors: [
        "Sheng Hong*",
        "Junjie He*",
        "Xinhu Zheng",
        "Chunran Zheng",
        "Shaojie Shen",
      ],
      url: "https://ieeexplore.ieee.org/document/10529285/",
      meta: "IEEE RA-L 2024 · Aug. 2023 – Jan. 2024",
      description:
        "Built a Gaussian mapping pipeline leveraging high-precision colored point clouds and plane normals from LIV odometry without COLMAP, and contributed to testing and open-sourcing an integrated handheld 3D reconstruction system.",
      tags: ["3DGS", "LIV Odometry", "3D Mapping"],
      links: [
        {
          label: "IEEE RA-L",
          url: "https://ieeexplore.ieee.org/document/10529285/",
        },
        {
          label: "GitHub",
          url: "https://github.com/sheng00125/LIV-GaussMap",
        },
      ],
    },
    {
      title: "IVFC Autonomous Driving SLAM",
      meta: "SLAM Leader · Feb. 2024 – Jun. 2024",
      description:
        "Developed the SLAM system for the 'Discovery' autonomous vehicle, achieving over 10 km urban mapping in Changshu and stable localization throughout a two-hour GPS-denied autonomous driving mission, winning First Prize (6th in China).",
      tags: ["SLAM", "Autonomous Driving", "Localization"],
      links: [],
    },
    {
      title: "ROBOCON Multi-Robot Control Systems",
      meta: "Software Leader · Aug. 2019 – Oct. 2020",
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
      detail: "Research Focus: Embodied Pre-training on Generalist Intelligence · Supervised by Prof. Haoang Li",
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
      org: "Meituan",
      role: "3D Reconstruction Algorithm Intern",
      detail:
        "Focused on large-scale UAV 3D reconstruction with hierarchical 3D Gaussian Splatting.",
      period: "May 2024 – Jul 2024",
      location: "Shenzhen, China",
    },
    {
      org: "SenseTime",
      role: "Computer Vision Algorithm Intern",
      detail:
        "Focused on computer vision perception and edge deployment for robotic chess systems.",
      period: "Dec 2021 – Jul 2022",
      location: "Shenzhen, China",
    },
  ],

  honors: [],

  skills: [],

  footer: {
    lastUpdated: "December 2026",
  },
};
