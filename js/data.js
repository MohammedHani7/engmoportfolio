/* ALL SITE CONTENT LIVES HERE. Edit this file to update the website. */
window.SITE = {
  email: "muhammad223101349@ksiu.edu.eg",
  phone: "+20 103 042 3095",
  tel: "tel:+201030423095",
  wa: "https://wa.me/201030423095",
  li: "https://www.linkedin.com/in/mohammed-hany-5878113b5/",
  gh: "https://github.com/MohammedHani7",
  nav: [
    { k: "home", h: "index.html", t: "Home" },
    { k: "about", h: "about.html", t: "About" },
    { k: "projects", h: "projects.html", t: "Projects" },
    { k: "skills", h: "skills.html", t: "Skills" },
    { k: "certificates", h: "certificates.html", t: "Certificates" },
    { k: "contact", h: "contact.html", t: "Contact" },
  ],
  /* Optional per-project fields: problem, solution (strings); objectives, features, tech (arrays);
     github, live (URLs); images ([{src,alt}]). Only the fields you add are displayed. */
  projects: [
    {
      id: "university-management",
      title: "University Management System",
      cat: "Management Systems",
      sum: "A comprehensive system for managing university-related operations.",
    },
    {
      id: "library-management",
      title: "Library Management System",
      cat: "Management Systems",
      sum: "A complete system for organizing and managing library operations.",
    },
    {
      id: "cam-scanner",
      title: "Cam Scanner System",
      cat: "AI & Vision",
      sum: "A scanner application.",
    },
    {
      id: "exam-cheating-detection",
      title: "Exam Cheating Detection Camera System",
      cat: "AI & Vision",
      sum: "A camera-based system designed to monitor exams and help detect potential cheating.",
      featured: true,
    },
    {
      id: "hospital-management",
      title: "Hospital Management System",
      cat: "Management Systems",
      sum: "A system for managing hospital operations and related information.",
    },
    {
      id: "gym-management",
      title: "Gym Management System",
      cat: "Management Systems",
      sum: "A system for managing gym-related operations and information.",
    },
    {
      id: "speech-to-sign",
      title: "Speech-to-Sign-Language Conversion System",
      cat: "AI & Vision",
      sum: "A system designed to convert spoken language into sign language.",
      featured: true,
    },
    {
      id: "football-analysis",
      title: "Football Match Analysis System",
      cat: "AI & Vision",
      sum: "A system focused on analyzing football matches.",
      featured: true,
    },
    {
      id: "robot-vacuum-cleaner",
      title: "Robot Vacuum Cleaner",
      cat: "AI & Vision",
      sum: "A deep reinforcement learning agent trained for two million steps and benchmarked against classical planners.",
      features: [
        "Cleaning agents trained with DQN, Double DQN and Dueling Double DQN for 2 million environment steps in a 10x10 grid world with generated room layouts.",
        "Learned agents benchmarked against random, zigzag and greedy BFS baselines on eight unseen test rooms.",
        "Training, evaluation and live visualisation pipeline: Q-network, replay buffer, and a renderer that compares the three variants room by room.",
      ],
      tech: ["PyTorch", "Gymnasium"],
    },
  ],
  skills: [
    { g: "Machine learning and vision", nomq: true, i: ["PyTorch", "TensorFlow", "Keras", "scikit-learn", "OpenCV", "NumPy", "pandas", "Matplotlib"] },
    { g: "Systems and low-level", i: ["C", "C++", "Assembly Language"] },
    { g: "General-purpose", i: ["Java", "Python", "R"] },
    { g: "Web", i: ["HTML", "CSS", "JavaScript"] },
    { g: "Logic programming", i: ["Prolog"] },
    { g: "Data and tools", nomq: true, i: ["SQL", "Power BI", "Git", "GitHub", "Jupyter Notebook", "VS Code"] },
  ],
  training: [
    {
      t: "Huawei AI Training",
      s: "Huawei Academy",
      d: "Completed training in Artificial Intelligence.",
    },
    {
      t: "Huawei Cloud Computing Training",
      s: "Huawei Academy",
      d: "Completed training in Cloud Computing.",
    },
  ],
  certs: [
    {
      i: "University of London",
      date: "July 21, 2026",
      t: "Understanding Research Methods",
      u: "https://www.coursera.org/account/accomplishments/verify/KJI2VTA8BWPC",
    },
    {
      i: "University of California, Davis",
      date: "November 25, 2026",
      t: "Critical Thinking Skills for the Professional",
      u: "https://www.coursera.org/account/accomplishments/verify/I620ZUZE9V8H",
    },
    {
      i: "Meta",
      date: "May 1, 2026",
      t: "Django Web Framework",
      u: "https://www.coursera.org/account/accomplishments/verify/RNWEM00J77S2",
    },
    {
      i: "University of Michigan",
      date: "April 3, 2026",
      t: "Applied Machine Learning in Python",
      u: "https://www.coursera.org/account/accomplishments/verify/8ZN99CBJRNY8",
    },
    {
      i: "IBM",
      date: "March 9, 2026",
      t: "Introduction to Software Engineering",
      u: "https://www.coursera.org/account/accomplishments/verify/JAEUGX2DZ4NR",
    },
    {
      i: "University of Michigan",
      date: "December 2, 2025",
      t: "Data Structures in C",
      u: "https://www.coursera.org/account/accomplishments/verify/VW9SZDN8W768",
    },
    {
      i: "University of Western Australia",
      date: "October 31, 2025",
      t: "Gender Equality",
      u: "https://www.coursera.org/account/accomplishments/verify/3LSF176K4Q1T",
    },
    {
      i: "Universidad de Palermo",
      date: "May 15, 2025",
      t: "Object-Oriented Programming with Java",
      u: "https://www.coursera.org/account/accomplishments/verify/5ENZPJ231SXE",
    },
  ],
};
