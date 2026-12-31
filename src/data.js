export const profile = {
  name: "Naveed Shirzadi",
  title: "Computer Science and Finance",
  headline: "I build software where code meets markets.",
  tagline:
    "Senior at CSUN studying Computer Science with a Finance minor. I ship full stack products for real organizations and I'm looking for fintech and financial software engineering roles.",
  about: [
    "I'm a senior Computer Science major with a Finance minor at California State University, Northridge, graduating May 2027. I like building products end to end, from Firebase backends to Flutter and React front ends, and I'm most interested in fintech and financial software.",
    "Outside class I lead technology for the Financial Management Association, manage the budget for the Entrepreneurs Club, and do plant genetics research in the ARCS Associate program. I also lead Supplemental Instruction sessions for Math 106, which has made me better at explaining technical ideas simply.",
  ],
  email: "shirzadinaveed@gmail.com",
  github: "https://github.com/NaveedShirzadi",
  linkedin: "https://www.linkedin.com/in/naveed-shirzadi",
  resume: "/Naveed_Shirzadi_Resume.pdf",
  cv: "/Naveed_Shirzadi_CV.pdf",
};

export const glance = [
  {
    label: "Studying",
    value: "Computer Science with a Finance minor at CSUN, graduating May 2027",
  },
  {
    label: "Building",
    value: "Flutter, React, and Firebase products used by real organizations",
  },
  {
    label: "Leading",
    value: "Technology for FMA and the budget for the Entrepreneurs Club",
  },
  {
    label: "Looking for",
    value: "Fintech and financial software engineering roles",
  },
];

export const projects = [
  {
    slug: "entrepreneurs-club-portal",
    name: "CSUN Entrepreneurs Club Portal",
    period: "Solo project, live, since March 2026",
    description:
      "The club's website and officer portal. More than ten officers use it to manage events, announcements, member attendance, and treasury records for roughly 50 members.",
    tags: ["HTML/CSS/JS", "Firebase Auth", "Firestore", "Firebase Hosting"],
    highlights: [
      "Designed, built, and deployed the whole site on my own.",
      "Officers sign in with Firebase Authentication, and club records live in Firestore.",
      "Brings events, announcements, attendance, and the treasury into one place.",
      "Styled in the club's red and black brand.",
    ],
    site: "https://csun-entrepreneurs.web.app",
  },
  {
    slug: "fma-website",
    name: "CSUN FMA Website",
    period: "Live, as FMA VP of Technology, since May 2026",
    description:
      "The public website for a Financial Management Association of over 100 members, with events, officers, membership, and resources.",
    tags: ["HTML/JS", "Firebase Auth", "Firestore", "GitHub Actions"],
    highlights: [
      "Wrote Firestore security rules that limit editing to an allowlisted set of signed in officers while everything stays publicly readable.",
      "Set up a GitHub Actions workflow that deploys to Firebase Hosting automatically.",
      "Connected a purchased custom domain to the live site.",
    ],
    site: "https://csun-fma.com",
  },
  {
    slug: "studyflow",
    name: "StudyFlow",
    period: "Team leader, team of 4, January to May 2026",
    description:
      "A cross platform study app for iOS, Android, web, macOS, and Windows. It pulls live courses and assignments from Canvas and uses AI to turn uploaded course PDFs into study guides.",
    tags: ["Flutter", "Dart", "Firebase", "Canvas LMS API", "Gemini", "Groq API"],
    highlights: [
      "Led a team of four through a Software Engineering course project.",
      "Built the backend AI pipeline that sends course PDFs to a large language model API and returns study guides.",
      "Connected the Canvas LMS REST API for live course and assignment data.",
      "Shipped collaborative scheduling, assignment tracking, and progress analytics, and tested them with real students.",
      "Handled debugging across the full codebase.",
    ],
    steps: [
      ["Connect", "A student signs in and links Canvas with their school's domain and an access token."],
      ["Upload", "They pick a course PDF from the study board."],
      ["Summarize", "The app sends it to a large language model and shows the study guide."],
      ["Plan", "The AI planner takes their subjects and free hours, then puts study time on the calendar."],
    ],
  },
  {
    slug: "marketplace-database-app",
    name: "Marketplace Database App",
    period: "Database Design course project, team of 2, summer 2026",
    description:
      "A desktop marketplace where people post items, browse by category, and leave reviews. The database itself enforces the business rules.",
    tags: ["Java", "Java Swing", "MySQL", "JDBC"],
    highlights: [
      "Designed the MySQL schema with foreign keys, constraints, and triggers.",
      "Built the Java Swing interface and connected it to the database with JDBC prepared statements.",
      "Hashed account passwords with PBKDF2.",
    ],
    steps: [
      ["Posting", "A trigger stops anyone from posting more than two items a day."],
      ["Reviewing", "You can't review your own item, and you get three reviews a day at most."],
      ["No edits", "A review can't be changed once it is submitted."],
    ],
    stepsTitle: "Rules the database enforces",
  },
  {
    slug: "multimedia-tools",
    name: "Multimedia System Design Projects",
    period: "Python, August to December 2026",
    description:
      "Command line tools for video and QA work, from matching film frames to work orders to loading test reports into a database.",
    tags: ["Python", "MongoDB", "FFmpeg", "Vimeo API", "Excel"],
    highlights: [
      "Built a tool that loads QA test reports from Excel into MongoDB, with flags for blockers, repeatable blockers, build dates, or a specific user.",
      "Exported results to Excel with frame ranges, timecodes, and a thumbnail for every shot.",
      "Developed a video toolkit for watermarks, intro and outro frames, thumbnails, metadata export, and Blender color removal.",
      "Submitted a hand written version of the QA tool alongside an AI assisted one, with the prompts used and a verification script.",
    ],
    steps: [
      ["Match", "Baselight frame exports are matched to Xytech work orders in MongoDB."],
      ["Render", "FFmpeg renders each flagged shot and burns in a file path watermark."],
      ["Report", "A spreadsheet lists every shot with its timecode and thumbnail."],
      ["Deliver", "The shots go to Vimeo through its REST API. The final run uploaded 14."],
    ],
  },
  {
    slug: "operating-systems",
    name: "Operating Systems Programs",
    period: "C, January to May 2026",
    description:
      "C programs that simulate process creation, CPU scheduling, and deadlock avoidance. You can try the scheduler in your browser.",
    tags: ["C", "Linked lists", "CPU scheduling", "Banker's algorithm"],
    highlights: [
      "Simulated process creation hierarchies with linked lists.",
      "Wrote FIFO, shortest job first, and shortest remaining time scheduling.",
      "Used the Banker's algorithm to avoid deadlock.",
      "Managed memory by hand with malloc and free.",
    ],
    demo: "scheduler",
  },
  {
    slug: "8-puzzle",
    name: "8 Puzzle Game",
    period: "C programming, fall 2025",
    description:
      "A sliding puzzle game written in C with dynamic two dimensional arrays, move validation, and manual memory management. You can play it here.",
    tags: ["C", "Memory management"],
    highlights: [
      "Builds the board with malloc and frees it when the game ends.",
      "Shuffles with 1,000 random moves instead of random tiles, so every board can be solved.",
      "Checks every move before it changes the board.",
    ],
    demo: "puzzle",
    code: "puzzle.c",
  },
  {
    slug: "java-array-list",
    name: "Custom Java Array List",
    period: "Project coordinator, fall 2025",
    description:
      "An array list built from scratch in Java, with dynamic resizing, insertion, removal, and index based access. Add a few items and watch it grow.",
    tags: ["Java", "Data structures"],
    highlights: [
      "Doubles its array and copies everything over when it runs out of room.",
      "Shifts items to make space for an insert or close the gap after a removal.",
      "Checks every index before using it.",
    ],
    demo: "arrayList",
    code: "CSArrayList.java",
  },
  {
    slug: "portfolio",
    name: "Personal Portfolio Website",
    period: "Solo project, since October 2026",
    description:
      "The site you're on, built with React and Vite. Every project opens on its own page here.",
    tags: ["React", "Vite", "GitHub Actions", "Firebase Hosting"],
    highlights: [
      "Built from small React components with plain CSS and no UI library.",
      "Every push to the main branch builds and publishes the site through GitHub Actions.",
      "Rewrote three of my C and Java class projects as demos that run in the browser.",
    ],
  },
  {
    slug: "investing-community",
    name: "Investing Community",
    period: "In progress",
    description:
      "A community for grounded investing conversation. Instead of trading tips, members compare portfolio allocation and risk exposure so every discussion has context.",
    tags: ["Community building", "Personal finance"],
    highlights: [],
  },
];

export const education = {
  school: "California State University, Northridge",
  degree: "Bachelor of Science in Computer Science, Minor in Finance",
  when: "Graduating May 2027",
  courses: [
    "Software Engineering",
    "Operating Systems",
    "Database Design",
    "Multimedia System Design",
    "Algorithm Design and Analysis",
    "Senior Design Project",
  ],
  certificate: {
    name: "Nazarian AI Certificate",
    org: "David Nazarian College of Business and Economics, CSUN, December 2026",
    detail:
      "Completed the AI Ladder, fifteen exercises across five rungs: Play, Direct, Create, Build, and Lead.",
  },
};

export const skills = [
  {
    group: "Languages",
    items: ["Python", "Java", "JavaScript", "SQL", "C", "Dart", "HTML and CSS"],
  },
  {
    group: "Frameworks and APIs",
    items: ["React", "Vite", "Flutter", "REST APIs", "JSON", "JDBC"],
  },
  {
    group: "Databases",
    items: ["MySQL", "MongoDB", "Firebase", "Firestore"],
  },
  {
    group: "Tools",
    items: [
      "Git and GitHub",
      "GitHub Actions",
      "Firebase Hosting",
      "FFmpeg",
      "Bash",
      "Maven",
      "Ubuntu",
      "VS Code",
      "IntelliJ IDEA",
      "Raspberry Pi",
      "Claude",
      "Excel",
    ],
  },
  {
    group: "Finance",
    items: [
      "Budgeting and treasury",
      "Financial reporting",
      "Portfolio allocation",
      "Risk exposure",
    ],
  },
  {
    group: "Spoken",
    items: ["English", "Persian"],
  },
];

export const involvements = [
  {
    role: "VP of Technology",
    org: "Financial Management Association (FMA), since May 2026",
    detail:
      "Built and run the club website for an organization of 100+ members, with Firestore security rules that limit editing to approved officers, automatic deployment through GitHub Actions, and a custom domain.",
  },
  {
    role: "Treasurer",
    org: "Entrepreneurs Club, since March 2026",
    detail:
      "Administer an annual operating budget of $1,000 to $5,000, track spending across club events, and produce financial reports for transparency. Also built the club's website and officer portal.",
  },
  {
    role: "Supplemental Instruction Leader, Math 106",
    org: "California State University, Northridge, since August 2026",
    detail:
      "Run two one hour sessions a week for a cohort of 20 students. I attend the Math 106 lectures to spot gaps in understanding, then build each session around them, including exam review.",
  },
  {
    role: "Undergraduate Researcher, ARCS Associate",
    org: "Dr. Yoshie Hanzawa's Plant Genetics Lab, since May 2026",
    detail:
      "Built small scale aeroponic growing systems for Seascape strawberries as part of an ongoing plant genetics project. Set up Raspberry Pi cameras to track root and plant growth and worked on a soil moisture sensor that reports wet and dry conditions.",
  },
  {
    role: "Student Senator",
    org: "CSUN College of Engineering and Computer Science",
    detail:
      "Co-led the STEM Fair as a student senator for the college.",
  },
  {
    role: "Guest Relations Student Assistant",
    org: "Student Outreach and Recruitment, CSUN, since October 2025",
    detail:
      "Help 40 to 45 visitors a day at the front desk, run campus tours, and support recruitment events including CSUN Open House and Admitted Matadors Day.",
  },
];
