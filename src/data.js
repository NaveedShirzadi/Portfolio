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
      "I designed and built the club's officer portal on my own. More than ten officers use it to run events, announcements, member attendance, and treasury records for roughly 50 members.",
    tags: ["HTML/CSS/JS", "Firebase Auth", "Firestore", "Firebase Hosting"],
    highlights: [
      "Designed, built, and deployed the whole site on my own.",
      "Built pages for events, a calendar, members, tasks, the treasury, a budget, goals, and announcements.",
      "Used Firebase Authentication for sign in and Firestore for the club's records.",
      "Styled it in the club's red and black brand.",
    ],
    site: "https://csun-entrepreneurs.web.app",
    story: [
      {
        title: "Everyone sees the same thing",
        text: "I used Firestore's live listeners instead of loading data once. When one officer adds an expense or moves an event, it shows up on everyone else's screen without a refresh.",
      },
      {
        title: "Planning an event",
        text: "Every event needs the same prep, so I made the portal set it up. Adding an event also creates its seven usual tasks, like the graphic, the announcement email, and the recap post, and assigns them to the event lead or the marketing lead.",
      },
      {
        title: "Taking attendance",
        text: "I built a separate check in page for meetings. It looks a person up by email. If they've been before, it adds one to their meeting count, and if they're new, it adds them to the member list.",
      },
      {
        title: "Keeping track of money",
        text: "As Treasurer I'm also one of the people using it. The treasury page tracks income and expenses with a running balance, and the budget page compares what we planned with what we spent and exports to CSV.",
      },
      {
        title: "Goals at a glance",
        text: "I drew the goal charts myself on an HTML canvas instead of adding a chart library. One shows how many goals are done, and the other breaks them down by category.",
      },
    ],
  },
  {
    slug: "fma-website",
    name: "CSUN FMA Website",
    period: "Live, as FMA VP of Technology, since May 2026",
    description:
      "I designed and built the public website for our Financial Management Association, which has over 100 members. It covers events, officers, membership, tutoring, and the club's weekly market reports.",
    tags: ["HTML/JS", "Firebase Auth", "Firestore", "GitHub Actions"],
    highlights: [
      "Designed and developed the site as VP of Technology.",
      "Wrote the Firestore security rules that decide who can change what.",
      "Set up a GitHub Actions workflow that deploys to Firebase Hosting automatically.",
      "Connected a purchased custom domain.",
    ],
    site: "https://csun-fma.com",
    story: [
      {
        title: "Officers can update it without me",
        text: "I didn't want every small change to need code. Approved officers sign in and edit events, officers, membership, resources, and photos right on the site, and everyone else sees the same pages without the editing buttons.",
      },
      {
        title: "Who can edit",
        text: "Hiding a button doesn't protect anything, so the real check happens in the database. My Firestore rules look for the signed in email on an editor list before allowing a change. Anyone can read the public content without an account.",
      },
      {
        title: "Forms that stay private",
        text: "Visitors can send a join form or a tutoring request without signing in, but only editors can read what was sent.",
      },
      {
        title: "Adding a semester at once",
        text: "Typing in events one at a time is slow. Officers can upload a calendar file instead, and the site reads the dates, shows a preview, and imports them together.",
      },
      {
        title: "Seeing what gets used",
        text: "I added a small activity page that counts visits by tab, so officers can see which parts of the site people open. Visits from signed in editors aren't counted.",
      },
    ],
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
    story: [
      {
        title: "What the study guide covers",
        text: "I didn't want a wall of text back. The app sends the PDF to Gemini with a prompt that asks for five things: a clear summary, the main topics, any deadlines, action items, and a short review checklist.",
      },
      {
        title: "Turning a reply into a calendar",
        text: "The study planner asks an AI model on Groq for a schedule, but the model answers in plain text. The app reads that text line by line, picks out each day, start time, and end time, and turns them into events on the calendar.",
      },
      {
        title: "Working with Canvas",
        text: "The app asks the Canvas REST API for a student's courses, then for the assignments in each one. Students use their own school's Canvas address and access token, so it isn't tied to one school.",
      },
    ],
  },
  {
    slug: "marketplace-database-app",
    name: "Marketplace Database App",
    period: "Database Design course project, team of 2, summer 2026",
    description:
      "A desktop marketplace where people post items, browse by category, and leave reviews. I designed the database and built the interface, and my teammate built the item, category, and review features.",
    tags: ["Java", "Java Swing", "MySQL", "JDBC"],
    highlights: [
      "Designed the MySQL schema with foreign keys, constraints, and triggers.",
      "Built the Java Swing interface and connected it to the database with JDBC.",
      "Hashed passwords with PBKDF2 and checked every signup field.",
    ],
    steps: [
      ["Posting", "A trigger stops anyone from posting more than two items a day."],
      ["Reviewing", "You can't review your own item, and you get three reviews a day at most."],
      ["No edits", "A review can't be changed once it is submitted."],
    ],
    stepsTitle: "Rules the database enforces",
    story: [
      {
        title: "Rules live in the database",
        text: "I put the business rules in MySQL triggers instead of only in the Java code. That way a rule still holds even if something other than our app writes to the database.",
      },
      {
        title: "Handling passwords",
        text: "The app never stores a password. It stores a PBKDF2 hash made with a random salt and 210,000 rounds, so two people with the same password end up with different hashes. It compares hashes in constant time, so timing doesn't give anything away.",
      },
      {
        title: "Keeping queries safe",
        text: "The app uses prepared statements, so what someone types is treated as data and never as SQL. Saving an item and its categories happens in one transaction. If any part fails, all of it is undone.",
      },
      {
        title: "Asking questions of the data",
        text: "A reports screen runs six queries, such as the most expensive item in each category, who posted the most on a given day, and which sellers have never had a poor review.",
      },
    ],
  },
  {
    slug: "multimedia-tools",
    name: "Multimedia System Design Projects",
    period: "Python, August to December 2026",
    description:
      "A set of Python command line tools I built for video and QA work. The biggest one takes a list of film frames that need fixing and turns it into finished clips, a spreadsheet, and uploads.",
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
    story: [
      {
        title: "Matching two systems",
        text: "Baselight and Xytech store the same shots under different folder paths. I drop the start of the Baselight path and look for the work order path with the same ending, which gives the real location of each shot.",
      },
      {
        title: "Turning frames into shots",
        text: "The export is a long list of single frame numbers. My script groups the ones in a row into ranges, so 32, 33, 34 becomes 32 to 34. Then it adds four seconds on each side, so an editor can see what happens around the problem.",
      },
      {
        title: "Making the timecodes",
        text: "Video people work in timecode, not frame numbers. I read the frame rate from the file with ffprobe and convert each frame to hours, minutes, seconds, and frames.",
      },
      {
        title: "The video toolkit",
        text: "The toolkit is one command with a flag for each step, so you can add a watermark, black frames, and a thumbnail in a single run. If FFmpeg can't draw text on that computer, it makes the watermark as an image and lays it over the video instead.",
      },
    ],
  },
  {
    slug: "operating-systems",
    name: "Operating Systems Programs",
    period: "C, January to May 2026",
    description:
      "Three C programs that simulate what an operating system does: creating processes, sharing the CPU, and avoiding deadlock. You can try the scheduler right here.",
    tags: ["C", "Linked lists", "CPU scheduling", "Banker's algorithm"],
    highlights: [
      "Simulated process creation and cleanup with linked lists.",
      "Wrote FIFO, shortest job first, and shortest remaining time scheduling.",
      "Used the Banker's algorithm to find a safe order for processes.",
      "Managed all of the memory by hand with malloc and free.",
    ],
    demo: "scheduler",
    story: [
      {
        title: "Sharing the CPU",
        text: "FIFO runs whoever arrived first, which is simple but leaves short jobs stuck behind long ones. Shortest job first fixes some of that. Shortest remaining time goes further and checks again every cycle, so a short job that just arrived can cut in. Switch between them above and watch the average turnaround change.",
      },
      {
        title: "Avoiding deadlock",
        text: "The Banker's program tracks what each process holds and what it might still ask for. It looks for an order where every process can finish. If there isn't one, it names the processes that would be stuck.",
      },
      {
        title: "Processes and their children",
        text: "Each process keeps a linked list of its children. Removing a process's descendants means following every child, and their children, and freeing each one. I used recursion for that, so nothing gets left behind in memory.",
      },
    ],
  },
  {
    slug: "8-puzzle",
    name: "8 Puzzle Game",
    period: "C programming, fall 2025",
    description:
      "A sliding puzzle I wrote in C, with a board built from dynamic two dimensional arrays. You can play it right here.",
    tags: ["C", "Memory management"],
    highlights: [
      "Built the board with malloc and freed it when the game ends.",
      "Checked every move before changing the board.",
      "Split the game into small functions for the board, the moves, and the input.",
    ],
    demo: "puzzle",
    code: "puzzle.c",
    story: [
      {
        title: "Making sure you can win",
        text: "Half of all random tile orders can't be solved. So instead of placing tiles at random, my program starts from a solved board and makes 1,000 random moves. Every move can be undone, so there is always a way back.",
      },
      {
        title: "How a move works",
        text: "The empty space is stored as 0. A move finds it, works out which tile would slide in, and checks that the tile is on the board. If it is, the two swap. If not, the board stays as it was.",
      },
      {
        title: "Any size board",
        text: "The functions take the size as an input, so the same code could run a larger puzzle. The game itself uses 3 by 3.",
      },
    ],
  },
  {
    slug: "java-array-list",
    name: "Custom Java Array List",
    period: "Project coordinator, fall 2025",
    description:
      "My own version of Java's ArrayList, built from scratch on a plain array. Add a few items below and watch it grow.",
    tags: ["Java", "Data structures"],
    highlights: [
      "Wrote adding, inserting, removing, searching, and resizing.",
      "Made it generic, so it can hold any type.",
      "Checked every index before using it.",
    ],
    demo: "arrayList",
    code: "CSArrayList.java",
    story: [
      {
        title: "Growing the array",
        text: "A Java array can't change size. When mine fills up, it makes a new one twice as big and copies everything over. Copying is slow, but doubling means it happens less and less often, so adding to the end stays fast on average.",
      },
      {
        title: "Why the front is slower",
        text: "Adding to the end just fills the next slot. Adding to the front has to move every item over by one first. You can see how many move in the demo.",
      },
      {
        title: "Cleaning up after a removal",
        text: "After removing an item, the class closes the gap and clears the slot left at the end. Without that, the list would keep holding on to an object nobody is using.",
      },
    ],
  },
  {
    slug: "portfolio",
    name: "Personal Portfolio Website",
    period: "Solo project, since October 2026",
    description:
      "The site you're on, built with React and Vite. Every project has its own page here, and some of them you can use.",
    tags: ["React", "Vite", "GitHub Actions", "Firebase Hosting"],
    highlights: [
      "Built from small React components with plain CSS and no UI library.",
      "Every push to the main branch builds and publishes the site through GitHub Actions.",
      "Three of my class projects run in the browser here.",
    ],
    story: [
      {
        title: "One file for the words",
        text: "Almost all of the text sits in one data file, separate from the layout. Adding a project means adding one entry, and its page, tags, and links come from that.",
      },
      {
        title: "Getting it online",
        text: "GitHub Actions builds the site and publishes it to Firebase Hosting. Pull requests get their own temporary link, so a change can be checked before it goes live.",
      },
      {
        title: "Made for everyone",
        text: "The site works on a phone or a wide screen, can be used with a keyboard, and turns off motion for people who ask their device for less of it.",
      },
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
