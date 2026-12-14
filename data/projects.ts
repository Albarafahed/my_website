export type ProjectCategory = "C# WinForms" | "C++" | "Backend" | "Frontend" | "Full Stack" | "UI Projects" | "Games" | "Applications" | "AI & Machine Learning" | "Automation" | "Python Applications";

export const projectCategoryGroups = [
  { id: "desktop", label: "Desktop Development", categories: ["C# WinForms", "C++"] },
  { id: "web", label: "Web Development", categories: ["Backend", "Frontend", "Full Stack"] },
  { id: "flutter", label: "Flutter Development", categories: ["UI Projects", "Games", "Applications"] },
  { id: "python", label: "Python Development", categories: ["AI & Machine Learning", "Automation", "Python Applications"] },
] as const;

export type ProjectIcon =
  | "id"
  | "contacts"
  | "clinic"
  | "building"
  | "pizza"
  | "calculator"
  | "notebook"
  | "game"
  | "code"
  | "terminal"
  | "database"
  | "mobile"
  | "book"
  | "tasks"
  | "medical"
  | "brain"
  | "server"
  | "graduation";

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  /** Additional classifications let one project appear in more than one development area. */
  categories?: readonly ProjectCategory[];
  description: string;
  image: string;
  technologies: readonly string[];
  highlights: readonly string[];
  repository?: string;
  collectionHref?: string;
  icon: ProjectIcon;
  featured?: boolean;
}

// Source of truth for every project and repository extracted from the legacy portfolio.
export const projects: Project[] = [
  {
    slug: "enterprise-inventory-analytics",
    title: "Enterprise AI-Powered Inventory Management & Analytics System (Graduation Project)",
    category: "Backend",
    categories: ["Backend", "AI & Machine Learning"],
    description: "Dec 2026 – Present · In progress: an offline-first enterprise inventory platform with a central SQL Server authority, per-device SQLite data, synchronization workflows, and predictive analytics.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", ".NET", "ASP.NET Core Web API", "SQL Server", "SQLite", "Python"],
    highlights: ["Offline-first architecture designed for continued warehouse operations during connectivity interruptions", "Central SQL Server and per-device SQLite synchronization model", "Modular backend services and controlled synchronization workflows", "Predictive inventory analytics planned through a Python-based AI service", "Current stage: requirements, architecture, and system design"],
    repository: "https://github.com/Albarafahed/EnterpriseInventory",
    icon: "brain",
    featured: true,
  },
  {
    slug: "contacts-management-api",
    title: "Contacts Management API",
    category: "Backend",
    description: "A Clean Architecture REST API for contact management, built with ASP.NET Core Web API, EF Core, SQL Server, Repository Pattern, Dependency Injection, and DTOs, with JWT authentication, RBAC and ownership authorization, logging, and auditing.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
    technologies: [".NET 8", "ASP.NET Core Web API", "EF Core", "SQL Server", "Clean Architecture", "JWT", "RBAC"],
    highlights: ["JWT authentication with refresh-token rotation and revocation", "Role-based and ownership-based authorization for contact data", "Contact and country management using application services and repositories", "Rate limiting, centralized exception handling, and secure password hashing", "Audit logs with admin-only access, filtering, and pagination", "Unit of Work, Dependency Injection, DTOs, and asynchronous EF Core operations"],
    repository: "https://github.com/Albarafahed/ContactsSystemCleanArchitecture",
    icon: "contacts",
    featured: true,
  },
  {
    slug: "student-management-api",
    title: "Student Management API",
    category: "Backend",
    description: "A .NET 8 RESTful API for student management, built with ASP.NET Core Web API, SQL Server, and ADO.NET using a layered architecture.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    technologies: [".NET 8", "ASP.NET Core Web API", "C#", "SQL Server", "ADO.NET", "JWT"],
    highlights: ["JWT authentication with access and refresh tokens", "Role-based and ownership-based authorization", "Login rate limiting and BCrypt password hashing", "Unit and integration tests with xUnit and Moq"],
    repository: "https://github.com/Albarafahed/StudentsApiThreeTierArchitecture",
    icon: "graduation",
    featured: true,
  },
  {
    slug: "dvld-system",
    title: "DVLD System",
    category: "C# WinForms",
    description: "Drivers, License & Vehicle Department System. A complete Windows Forms management system.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C# WinForms", "SQL Server", "3-Tier", "ADO.NET"],
    highlights: ["Drivers management", "License management", "Testing workflow", "User management"],
    repository: "https://github.com/Albarafahed/DVLD-Windows-Form-CSharp",
    icon: "id",
    featured: true,
  },


  {
    slug: "clinic-management",
    title: "Clinic Management System",
    category: "C# WinForms",
    description: "A healthcare management desktop application built using C# and SQL Server.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C# WinForms", "SQL Server", ".NET Framework 4.7.2", "Architecture"],
    highlights: ["Patients management", "Doctors management", "Appointments", "Medical operations"],
    repository: "https://github.com/Albarafahed/Clinic-Windows-Form-CSharp",
    icon: "clinic",
    featured: true,
  },

  {
    slug: "contacts-management",
    title: "Contacts Management",
    category: "C# WinForms",
    description: "Contact management system using layered architecture and SQL Server database.",
    image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C# WinForms", "SQL Server", "EF", "Layered Architecture"],
    highlights: ["Contact CRUD operations", "Country management", "Image path handling", "DataGridView binding"],
    repository: "https://github.com/Albarafahed/Contact-Windows-Form-CSharp",
    icon: "contacts",
    featured: false,
  },
  
  {
    slug: "real-estate-solution",
    title: "Real Estate Management System",
    category: "C# WinForms",
    description:
      "A desktop real estate management system built using C# WinForms, SQL Server, ADO.NET, and N-Tier Architecture. Manage clients, properties, contracts, payments, and reports through an organized desktop application.",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", ".NET 9", "SQL Server", "ADO.NET", "N-Tier"],
    highlights: ["Client management", "Property management", "Contract management", "Payments and reports"],
    repository: "https://github.com/Albarafahed/RealEstateSolution-Windows-Form-CSharp",
    icon: "building",
    featured: false,
  },
  {
    slug: "pizza-ordering",
    title: "Pizza Ordering System",
    category: "C# WinForms",
    description: "Windows Forms ordering application built using C#.",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C# WinForms", "UI Design", "Order Management","JSON Storage"],
    highlights: ["C# WinForms", "User interface design", "Order management"],
    repository: "https://github.com/Albarafahed/Pizza-Ordering-Management-System--Windows-Form-CSharp",
    icon: "pizza",
  },
  {
    slug: "calculator",
    title: "Calculator",
    category: "C# WinForms",
    description: "A simple calculator desktop application.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "Event Handling"],
    highlights: ["C#", "Windows Forms", "Event handling"],
    repository: "https://github.com/Albarafahed/Calculator-Windows-Form-CSharp",
    icon: "calculator",
  },
  {
    slug: "note-book",
    title: "Notebook",
    category: "C# WinForms",
    description: "Text editing desktop application.",
    image: "https://images.unsplash.com/photo-1455390582262-044c5703a38b?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "File Handling"],
    highlights: ["File handling", "Windows Forms", "C# events"],
    repository: "https://github.com/Albarafahed/Note-Book-Windows-Form-CSharp",
    icon: "notebook",
  },
  
  {
    slug: "xo-game",
    title: "XO Game",
    category: "C# WinForms",
    description: "Classic Tic Tac Toe game using Windows Forms.",
    image: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "Game Logic"],
    highlights: ["Game logic", "C# programming", "UI interaction"],
    repository: "https://github.com/Albarafahed/XO-Game-Windows-Form-CSharp",
    icon: "game",
  },
  
  {
    slug: "programming-courses",
    title: "Programming Courses",
    category: "C++",
    description: "A problem-solving collection spanning programming challenges and applications.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C++", "Problem Solving", "Algorithms"],
    highlights: ["Course 4 - Problem Solving", "Course 5 - Programming Challenges", "Course 7 - Advanced Problems", "Course 8 - Programming Applications"],
    repository: "https://github.com/Albarafahed/cpp-problem-solving/blob/main/README.md",
    icon: "code",
  },
  {
    slug: "console-applications",
    title: "Console Applications",
    category: "C++",
    description: "A set of C++ console applications focused on object-oriented programming.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C++", "OOP", "Console"],
    highlights: ["ATM System", "Bank Functional", "Bank Extension", "Bank OOP"],
    repository: "https://github.com/Albarafahed/cpp-console-projects/blob/main/README.md",
    icon: "terminal",
  },
  {
    slug: "data-structures",
    title: "Data Structures",
    category: "C++",
    description: "C++ implementations exploring core data structures and algorithms.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C++", "Algorithms", "Data Structures"],
    highlights: ["Undo & Redo", "Linked Lists", "Stack", "Queue", "File Handling"],
    repository: "https://github.com/Albarafahed/Course-13-Abu-Hadhoud-C-project-by-Data-Structurs-",
    icon: "code",
  },
  {
    slug: "sql-database-practice",
    title: "SQL Database Concepts & Practices",
    category: "Backend",
    description: "Database design, SQL programming, and real-world practice in SQL Server.",
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=1200&q=85",
    technologies: ["SQL Server", "T-SQL", "Database Design"],
    highlights: ["Clinic, library, car rental, online store, and karate club designs", "Views, functions, stored procedures, triggers", "54 solved SQL challenges"],
    repository: "https://github.com/Albarafahed/SQL-Database-Part-of-Concepts-and-Practices-by-Programming-Advices",
    icon: "database",
  },
  {
    slug: "flutter-ui-projects",
    title: "Flutter UI Projects",
    category: "UI Projects",
    collectionHref: "/flutter/ui",
    description: "Mobile interface projects including Modern UI, Smart Home UI, and ImageLab.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Flutter", "Dart", "UI"],
    highlights: ["Modern UI", "Smart Home UI", "ImageLab"],
    repository: "https://github.com/Albarafahed/flutter-ui-projects/blob/main/README.md",
    icon: "mobile",
  },
  {
    slug: "flutter-games",
    title: "Flutter Games",
    category: "Games",
    collectionHref: "/flutter/games",
    description: "A Flutter game collection focused on interaction and game mechanics.",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Flutter", "Dart", "Games"],
    highlights: ["Memory Math Game", "XO Game", "Rock Paper Scissors"],
    repository: "https://github.com/Albarafahed/flutter-games/blob/main/README.md",
    icon: "game",
  },
  {
    slug: "flutter-applications",
    title: "Flutter Applications",
    category: "Applications",
    collectionHref: "/flutter/apps",
    description: "Flutter application projects including a BMI Calculator and Event Manager.",
    image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Flutter", "Dart", "Apps"],
    highlights: ["BMI Calculator", "Event Manager"],
    repository: "https://github.com/Albarafahed/flutter-applications/blob/main/README.md",
    icon: "mobile",
  },
  {
    slug: "medical-center",
    title: "Medical Center",
    category: "Python Applications",
    description: "Python desktop application for managing medical center operations.",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Python", "Desktop Application"],
    highlights: ["Medical center operations", "Python desktop application"],
    repository: "https://github.com/Albarafahed/Medical-Center-Paython-",
    icon: "medical",
  },
  {
    slug: "academic-advisor-ai",
    title: "Academic Advisor AI",
    category: "AI & Machine Learning",
    description: "AI assistant prototype designed to support academic advising.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Python", "AI"],
    highlights: ["Academic advising", "AI assistant prototype"],
    repository: "https://github.com/Albarafahed/Academic-Advisor-AI-Paython",
    icon: "brain",
  },

  {
    slug: "win-sys-tools",
    title: "WinSysTools – Windows System Utilities",
    category: "C# WinForms",
    description: "A Windows desktop utility application built with C# and .NET 8, bringing system, hardware, display, Wi-Fi, audio, power, and Microsoft Office automation tools into one interface.",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", ".NET 8", "Windows Forms", "WMI", "Win32 API", "NAudio"],
    highlights: ["Inspect CPU, memory, Windows, GPU, and display information", "Explore battery, processes, audio devices, and Wi-Fi networks", "Demonstrate native Windows APIs through P/Invoke", "Create Word, Excel, and PowerPoint files and automate Outlook through COM"],
    repository: "https://github.com/Albarafahed/WinSysTools-Windows-Form-CSharp",
    icon: "terminal",
  },
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance AI System",
    category: "AI & Machine Learning",
    categories: ["AI & Machine Learning", "Backend"],
    description: "An academic machine-learning system that estimates industrial machine failure probability, classifies operational risk, manages maintenance records, and presents alerts through a web dashboard.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Python", "Scikit-learn", "Pandas", "Flask", "SQLite", "JavaScript"],
    highlights: ["Compare six classification algorithms using stratified cross-validation", "Tune models and select a decision threshold using validation data", "Classify machine risk as Normal, Warning, or Critical", "Manage machines, predictions, maintenance history, alerts, and audit logs"],
    repository: "https://github.com/Albarafahed/Predictive-Maintenance",
    icon: "brain",
    featured: true,
  },
  {
    slug: "pool-table-control",
    title: "Pool Table Control",
    category: "C# WinForms",
    description: "A reusable Windows Forms UserControl for managing billiard table sessions, tracking elapsed time, and calculating rental fees in real time.",
    image: "https://images.unsplash.com/photo-1604167505518-1a9b5f6b1a3b?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "UserControl", "Events", "OOP"],
    highlights: ["Start, pause, resume, and end table sessions", "Track elapsed time with a live timer", "Calculate rental fees from elapsed seconds using decimal precision", "Configure hourly rates and currency symbols", "Raise a completion event with session details"],
    repository: "https://github.com/Albarafahed/Pool",
    icon: "tasks",
  },
  {
    slug: "traffic-light-control",
    title: "Traffic Light Control",
    category: "C# WinForms",
    description: "A reusable C# Windows Forms UserControl that simulates a traffic light with automatic state transitions, configurable durations, countdown display, and custom events.",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "UserControl", "Timer", "Events", "OOP"],
    highlights: ["Simulate Red, Orange, and Green light states", "Run automatic transitions with a configurable timer", "Customize each light duration and display a countdown", "Expose Start and Stop methods", "Raise custom events when each light turns on or off"],
    repository: "https://github.com/Albarafahed/trafic-light-Project",
    icon: "code",
  },
];


