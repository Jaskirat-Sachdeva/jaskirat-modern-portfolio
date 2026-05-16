export const personalInfo = {
  name: "Jaskirat Sachdeva",
  role: "Software Engineer ",
  headline:
    "Software Engineer",
  location: "London, United Kingdom",
  email: "jaskirat.s.sachdeva@gmail.com",
  github: "https://github.com/jaskirat-sachdeva",
  linkedin: "https://www.linkedin.com/in/jaskirat-sachdeva/",
  profileImage: "/profile_pic.png",
  logoText: "Jaskirat Sachdeva"
};

export const about = {
  intro:
    "I am a Software Engineer at Leonardo and a First Class (80%) Computer Science graduate from Royal Holloway, University of London. I enjoy designing and building reliable software across embedded systems, realtime tools, modern web applications and AI-focused projects.",
  details:
    "My experience spans the full software lifecycle, from requirements engineering and software architecture through to C++ development, TDD/BDD-based testing, host & target based validation, documentation and CI pipeline delivery. I am particularly interested in embedded software, AI engineering, cloud-native applications and data visualisation & analysis.",
  highlights: [
    "Software Engineer at Leonardo",
    "First Class Honours (80%) in Computer Science",
    "Embedded C++, Python & Javascript",
    "AI and Embedded Software Enthusiast"
  ]
};

export const skills = [
  "C++",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Java",
  "Haskell",
  "C",
  "ADA",
  "Django",
  "Flask",
  "Node.js",
  "Express",
  "HTML/CSS",
  "WordPress",
  "SQL",
  "pandas",
  "Matplotlib",
  "NumPy",
  "Docker",
  "Kubernetes",
  "OpenShift",
  "CI/CD",
  "Serverless",
  "Git",
  "GitHub",
  "Azure DevOps",
  "CMake",
  "Catch2",
  "Visual Studio",
  "VS Code",
  "IndexedDB",
  "GDAL",
  "HTML5 Canvas",
  "Service Workers",
  "Embedded Software",
  "Software Architecture",
  "Telemetry",
  "AI Engineering"
];

export const experiences = [
  {
    company: "Leonardo",
    role: "Software Engineer",
    dates: "09/2024 - Present",
    logo: "/experience/leonardo.png",
    description: [
      "Contribute to the end-to-end software development lifecycle for embedded defence systems, including requirements engineering, feature design, software architecture and C++ development.",
      "Participate in lab-based testing, BDD-based test implementation, documentation and system validation activities to support robust and maintainable software delivery.",
      "Build and maintain CI pipelines to streamline software quality assurance and delivery across engineering teams.",
      "Take on Scrum Master responsibilities, including facilitating stand-ups, retrospectives and team delivery ceremonies."
    ]
  },
  {
    company: "Microsoft Mentorship Program",
    role: "Mentee",
    dates: "11/2023 - 12/2023",
    logo: "/experience/microsoft.png",
    description: [
      "Completed a competitive five-week mentorship programme focused on Azure integration, project management and professional development.",
      "Contributed to a highly commended project recognised for innovation and practical real-world application.",
      "Developed research, presentation and collaboration skills under the guidance of experienced Microsoft mentors.",
      "Explored software engineering career pathways and strengthened understanding of cloud-focused project delivery."
    ]
  },
  {
    company: "AAA Emporia Limited",
    role: "Junior Web Designer",
    dates: "06/2020 - 08/2024",
    logo: "/experience/ashven.JPG",
    description: [
      "Led the development and optimisation of e-commerce product listings using WordPress to improve online presentation and usability.",
      "Enhanced user experience through website design improvements and structured product content updates.",
      "Supported e-commerce operations by improving the quality, consistency and performance of online listings.",
      "Contributed to increased online sales through better digital presentation and operational website improvements."
    ]
  },
  {
    company: "Sikh Wisdom",
    role: "Web Designer & Digital Marketing Volunteer",
    dates: "06/2020 - Present",
    logo: "/experience/sikhwisdom.png",
    description: [
      "Support the digital transformation of Sikh Wisdom through website development, content updates and SEO-focused improvements.",
      "Helped increase website traffic and user engagement, reaching around 4K monthly visits.",
      "Work on digital marketing, search visibility and website usability to improve the organisation's online presence.",
      "Maintain and improve web content to support community outreach and user engagement."
    ]
  }
];

export const projects = [
  {
    title: "Portfolio Website",
    category: "Personal",
    description:
      "Designed and developed a responsive personal portfolio website using React and modern frontend practices to showcase projects, skills, experience and professional achievements.",
    tech: ["React", "JavaScript", "HTML", "CSS", "Responsive Design"],
    image: "/projects/portfolio.png",
    github: "https://github.com/Jaskirat-Sachdeva/react-js-personal-portfolio-main",
    demo: "ADD_LIVE_SITE_OR_YOUTUBE_LINK_HERE",
    featured: false
  },
  {
    title: "Car Dealership Web Application",
    category: "Personal",
    description:
      "Developed and deployed a full-stack car dealership web application using Django, React and Node.js, with authentication, dynamic pages, MongoDB services and cloud-native deployment features.",
    tech: ["Django", "React", "Node.js", "MongoDB", "Docker", "Kubernetes", "IBM Cloud"],
    image: "/projects/car_dealership.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "ADD_YOUTUBE_DEMO_LINK_HERE",
    featured: true
  },
  {
    title: "Offline HTML5 Maps Application",
    category: "University",
    description:
      "Final year project building an interactive offline map application using HTML5 Canvas and IndexedDB, with geolocation, dynamic search, distance calculation, zooming and panning.",
    tech: ["HTML5", "Canvas", "IndexedDB", "JavaScript", "GDAL", "Service Workers"],
    image: "/projects/map.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "https://youtu.be/25Rin3Ftk3g",
    featured: true
  },
  {
    title: "React Web Application using Spotify API",
    category: "Personal",
    description:
      "Developed Jammming, a React web application that allows users to explore the Spotify library, create personalised playlists and save them to their Spotify accounts using the Spotify API.",
    tech: ["React", "JavaScript", "Spotify API", "HTML", "CSS", "Git"],
    image: "/projects/jammming.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "https://youtu.be/OAgPDHgnHuM",
    featured: true
  },
  {
    title: "Platform Game - Team Games Project",
    category: "University",
    description:
      "Worked in a four-person team to build a side-scrolling platform game where a monkey collects coconuts while avoiding bombs, with health, scoring and gameplay systems.",
    tech: ["Python", "Game Development", "Git", "Team Collaboration"],
    image: "/projects/monkey.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "https://youtu.be/zeFUeZavgr4",
    featured: false
  },
  {
    title: "Postfix/Infix Calculator Application",
    category: "University",
    description:
      "Built a calculator application for infix and postfix expressions using Java, JavaFX and Maven, applying test-driven development with JUnit and SDLC best practices.",
    tech: ["Java", "JavaFX", "Maven", "JUnit", "TDD", "Gitflow"],
    image: "/projects/calculator.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "https://youtu.be/DC-XE9L7yeo",
    featured: false
  },
  {
    title: "Restaurant Management System Web App",
    category: "University",
    description:
      "Co-led a team of nine to develop a restaurant management system using Python Flask, SQLAlchemy and HTML/CSS, implementing client user stories and backend database models.",
    tech: ["Python", "Flask", "SQLAlchemy", "HTML", "CSS", "Trello", "Agile"],
    image: "/projects/restaurant.png",
    github: "ADD_GITHUB_LINK_HERE",
    demo: "https://youtu.be/rso2Cpb39LI",
    featured: true
  }
];

export const certifications = [
  {
    title: "AI Engineering (IBM Professional Certificate)",
    provider: "Coursera · IBM",
    date: "11/2025 - Present",
    description:
      "Currently completing a 13-course IBM professional certificate covering machine learning, deep learning, neural networks and generative AI, with practical work using TensorFlow, PyTorch, Keras, Hugging Face, LangChain and Gradio.",
    link: "ADD_CERTIFICATE_LINK_WHEN_COMPLETE"
  },
  {
    title: "Certified ScrumMaster® (CSM)",
    provider: "Scrum Alliance",
    date: "09/2025",
    description:
      "Completed Certified ScrumMaster training and certification, covering Agile principles, Scrum facilitation, sprint planning, backlog refinement, stakeholder communication and removing impediments for high-performing teams.",
    link: "ADD_CERTIFICATE_LINK_HERE"
  },
  {
    title: "IT Scrum Master (IBM Professional Certificate)",
    provider: "Coursera · IBM",
    date: "02/2025 - 07/2025",
    description:
      "Completed an IBM professional certificate covering Agile project management, Scrum facilitation, DevOps, IT fundamentals and the software development lifecycle, including scenario-based projects and a Scrum Master capstone.",
    link: "https://www.coursera.org/account/accomplishments/specialization/HQ2MKM170CMP"
  },
  {
    title: "Full Stack Software Developer (IBM Professional Certificate)",
    provider: "Coursera · IBM",
    date: "06/2024 - 07/2024",
    description:
      "Completed a professional certificate covering front-end and back-end technologies including Node.js, React and Django, alongside cloud-native tools such as Docker, Kubernetes, CI/CD, containerisation and microservices.",
    link: "https://coursera.org/share/bbacdfdaa9b77b57fea4e078c481b28f"
  }
];
