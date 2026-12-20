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
  icon: ProjectIcon;
  featured?: boolean;
  status?: "In Progress" | "Completed";
}

// Source of truth for every project and repository extracted from the legacy portfolio.
export const projects: Project[] = [
  {
    slug: "enterprise-inventory-analytics",
    title: "Enterprise AI-Powered Inventory Management & Analytics System (Graduation Project)",
    category: "Backend",
    categories: ["C# WinForms", "Backend", "AI & Machine Learning"],
    description: "Dec 2026 – Present · In progress: an offline-first enterprise inventory platform with a central SQL Server authority, per-device SQLite data, synchronization workflows, and predictive analytics.",
    image: "https://images.openai.com/static-rsc-4/Ad6ToRtq0z-qRQb8wla9Jy1VZvZO8lzMyLMTs57yHFKJQMXWg4WiQimmzPKc3WfIWV15e3YJZDKsCLs-tNb230Xq5hKH85TrPkkH2N43CwaWUPisODth34Pb5GbTzJbuQJe3HKsdgqhNnfi_g6xacsL3wdFGjXnMwY5mggLlPWE?purpose=inline",
    technologies: ["C#", ".NET", "ASP.NET Core Web API", "SQL Server", "SQLite", "Python"],
    highlights: ["Offline-first architecture designed for continued warehouse operations during connectivity interruptions", "Central SQL Server and per-device SQLite synchronization model", "Modular backend services and controlled synchronization workflows", "Predictive inventory analytics planned through a Python-based AI service", "Current stage: requirements, architecture, and system design"],
    repository: "https://github.com/Albarafahed/EnterpriseInventory",
    icon: "brain",
    featured: true,
    status: "In Progress",
  },
  {
    slug: "tvet-licensing-system",
    title: "TVET Licensing Management System",
    category: "C# WinForms",
    categories: ["C# WinForms", "Backend"],
    description: "A centralized training and vocational education licensing system that combines a C# Windows Forms desktop client with a .NET 10 ASP.NET Core Web API and SQL Server database.",
    image: "https://raw.githubusercontent.com/Albarafahed/TVETLicensingSystem/master/Image/Main.png",
    technologies: ["C#", ".NET 10", "Windows Forms", "ASP.NET Core Web API", "Entity Framework Core", "SQL Server", "Clean Architecture", "JWT"],
    highlights: ["Management of institutes, trainers, trainees, programs, enrollments, certificates, and fee bonds", "Windows Forms client integrated with the ASP.NET Core Web API", "Clean Architecture with Domain, Application, Infrastructure, and API layers", "JWT authentication, refresh tokens, role-based authorization, and rate limiting", "Audit logging for important user activities", "Swagger / OpenAPI documentation and SQL Server database scripts"],
    repository: "https://github.com/Albarafahed/TVETLicensingSystem",
    icon: "graduation",
    featured: true,
  },
  {
    slug: "contacts-management-api",
    title: "Contacts Management System",
    category: "Backend",
    categories: ["C# WinForms", "Backend"],
    description: "A secure contact management solution combining a C# Windows Forms client with a .NET 10 ASP.NET Core REST API, built using Clean Architecture and SQL Server.",
    image: "https://raw.githubusercontent.com/Albarafahed/ContactsSystemCleanArchitecture/master/docs/images/contacts-list.png",
    technologies: ["C#", ".NET 10", "Windows Forms", "ASP.NET Core Web API", "EF Core", "SQL Server", "Clean Architecture", "JWT", "RBAC"],
    highlights: ["Windows Forms client for login, registration, contact management, user administration, and audit-log viewing", "JWT authentication with refresh-token rotation, revocation, and logout", "Role-based and ownership-based authorization for contact data", "Contact and country management using application services and repositories", "Rate limiting, centralized exception handling, and secure password hashing", "Audit logs with admin-only access, filtering, and pagination"],
    repository: "https://github.com/Albarafahed/ContactsSystemCleanArchitecture",
    icon: "contacts",
    featured: true,
  },
  {
    slug: "student-management-api",
    title: "Student Management API",
    category: "Backend",
    description: "A .NET 8 RESTful API for student management, built with ASP.NET Core Web API, SQL Server, and ADO.NET using a layered architecture.",
    image: "https://images.openai.com/static-rsc-4/wE45-M_fqijmO99oSWRU2-fM1mN5nNRUGn6-RmC8KT6pLYGEGYFFT9ZJx7K93XZMn0vpdvumn3U-WHee7jcXGT0_tiiinmdwMW42QzjfSguOhxvLFKBDmCtDbuQJ-6g7WLNfO9JiMtmoqEsFZ2gvlLzhgVzeGRY1otEX7IjdIio?purpose=inline",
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
    description: "A C# Windows Forms application for managing people, drivers, driving-license applications, test appointments, license issuance, and related services through SQL Server and a 3-tier structure.",
    image: "https://khamsat.hsoubcdn.com/images/profiles/402375/6156c156bb1c52dff2dc34082e3f79d6.jpg",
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
    description: "A C# Windows Forms clinic system that organizes patient records, appointments, doctor visits, pharmacy workflows, billing, and payments through a SQL Server-backed desktop application.",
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
    description: "A C# Windows Forms contact manager built with a layered structure, using SQL Server for contact and country records, image-path handling, and DataGridView binding.",
    image: "https://images.openai.com/static-rsc-4/gTPOyNLAeb3RocrdNV3PBPOvOMbamVss57qOAl8eiD6Qp5VhQbJ0UySbIpfe9i_RF78jMzkL4MCAQCw4YPa11flkHhV495duR7T6Zd6OAtsPmgFVdrARZJGc6M2EbnMVCpD5rGkpcwpyR9tgIXlR9otaOWPH_HbpP6FpPDFLSsvJnq-YN1xA4YrRZZTSmvkf?purpose=inline",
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
    description: "A C# Windows Forms ordering application that practices desktop UI design, order-management workflows, and JSON-based data storage.",
    image: "https://images.openai.com/static-rsc-4/3WsLuqwg7cCdFH9HbIaFV0Gejv29Qvtba8297UNc3fSsZOWw0j5T5BtA-ENoVBIyJap5_Nb-CiWdCV-QEA5EdPVi804MtdSClM-bKXa73miXLLImDGXOcEOTvbrBwcuANrlpricRFarV_S4bfBAKLwRBgegANf5d2IdcuuaLsss3_FqSBMO3BzN5Hvd3ZcZa?purpose=inline",
    technologies: ["C# WinForms", "UI Design", "Order Management","JSON Storage"],
    highlights: ["C# WinForms", "User interface design", "Order management"],
    repository: "https://github.com/Albarafahed/Pizza-Ordering-Management-System--Windows-Form-CSharp",
    icon: "pizza",
  },
  {
    slug: "calculator",
    title: "Calculator",
    category: "C# WinForms",
    description: "A C# Windows Forms calculator for practicing event-driven UI programming and handling user input for arithmetic operations.",
    image: "https://raw.githubusercontent.com/Albarafahed/Calculator-Windows-Form-CSharp/master/Images/Calculator.png",
    technologies: ["C#", "Windows Forms", "Event Handling"],
    highlights: ["C#", "Windows Forms", "Event handling"],
    repository: "https://github.com/Albarafahed/Calculator-Windows-Form-CSharp",
    icon: "calculator",
  },
  {
    slug: "note-book",
    title: "Notebook",
    category: "C# WinForms",
    description: "A lightweight C# Windows Forms text editor that practices file handling, form events, and desktop text-editing interactions.",
    image: "https://images.unsplash.com/photo-1722929025573-3d461531ac4d?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", "Windows Forms", "File Handling"],
    highlights: ["File handling", "Windows Forms", "C# events"],
    repository: "https://github.com/Albarafahed/Note-Book-Windows-Form-CSharp",
    icon: "notebook",
  },
  
  {
    slug: "xo-game",
    title: "XO Game (Windows Forms)",
    category: "C# WinForms",
    description: "A two-player Tic-Tac-Toe desktop game built with C# and Windows Forms, applying turn-based game logic and interactive UI events.",
    image: "https://images.openai.com/static-rsc-4/9xGyKa1gl6E7mh8vBmSNG6MjVogpGAS8P0Bzv9hfyH8WZ8IRevjm0C_btTh2j1lcabl174H0K7dwznxOxM9dmCjclaa-EbT06P8TE1lB5Y9p0ndKG5qHpnZSH6nCHBXiHJ4MAKHYkbt7aKyslW-knJyLFRSv4WDsQaWj0xmQuZM?purpose=inline",
    technologies: ["C#", "Windows Forms", "Game Logic"],
    highlights: ["Game logic", "C# programming", "UI interaction"],
    repository: "https://github.com/Albarafahed/XO-Game-Windows-Form-CSharp",
    icon: "game",
  },
  
  {
    slug: "programming-courses",
    title: "Programming Courses",
    category: "C++",
    description: "A C++ learning repository collecting progressively challenging problem-solving exercises, programming challenges, and small applications.",
    image: "https://pbs.twimg.com/profile_images/1535752583645642756/B6lpw2vW.jpg",
    technologies: ["C++", "Problem Solving", "Algorithms"],
    highlights: ["Course 4 - Problem Solving", "Course 5 - Programming Challenges", "Course 7 - Advanced Problems", "Course 8 - Programming Applications"],
    repository: "https://github.com/Albarafahed/cpp-problem-solving/blob/main/README.md",
    icon: "code",
  },
  {
    slug: "console-applications",
    title: "Console Applications",
    category: "C++",
    description: "A collection of C++ console projects that model ATM and banking workflows while practicing object-oriented programming and class design.",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C++", "OOP", "Console"],
    highlights: ["ATM System", "Bank Functional", "Bank Extension", "Bank OOP"],
    repository: "https://github.com/Albarafahed/cpp-console-projects/blob/main/README.md",
    icon: "terminal",
  },
  {
    slug: "data-structures",
    title: "Data Structures",
    category: "C++",
    description: "C++ implementations of linked lists, stacks, queues, file handling, and undo/redo behavior to practice core data structures and algorithmic thinking.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C++", "Algorithms", "Data Structures"],
    highlights: ["Undo & Redo", "Linked Lists", "Stack", "Queue", "File Handling"],
    repository: "https://github.com/Albarafahed/Course-13-Abu-Hadhoud-C-project-by-Data-Structurs-",
    icon: "code",
  },
  {
    slug: "modern-ui",
    title: "Modern UI",
    category: "UI Projects",
    description: "A modern Flutter interface project focused on clean visual design, responsive layouts, and reusable Flutter widgets.",
    image: "https://cdn.dribbble.com/userupload/43559135/file/original-96242158826fc8ba9e6aed660f343641.png?resize=1600x1200",
    technologies: ["Flutter", "Dart", "Responsive UI"],
    highlights: ["Modern interface design", "Responsive layouts", "Reusable Flutter widgets"],
    repository: "https://github.com/Albarafahed/Modern-UI-Flutter",
    icon: "mobile",
  },
  {
    slug: "smart-home-ui",
    title: "Smart Home UI",
    category: "UI Projects",
    description: "A smart home mobile interface featuring a modern dashboard, custom widgets, and interactive components.",
    image: "https://images.unsplash.com/photo-1558008258-3256797b43f3?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Flutter", "Dart", "Custom Widgets"],
    highlights: ["Smart home dashboard", "Custom widgets", "Interactive components"],
    repository: "https://github.com/Albarafahed/Smart-Home-UI-Flutter-",
    icon: "mobile",
  },
  {
    slug: "imagelab",
    title: "ImageLab",
    category: "UI Projects",
    description: "A Flutter app for experimenting with image-focused screens, visual interactions, and reusable mobile UI components.",
    image: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Flutter", "Dart", "Image UI"],
    highlights: ["Image-focused interface", "Flutter UI components", "Visual interaction"],
    repository: "https://github.com/Albarafahed/ImageLab",
    icon: "mobile",
  },
  {
    slug: "flutter-xo-game",
    title: "XO Game (Flutter)",
    category: "Games",
    description: "A classic Tic Tac Toe game developed with Flutter, featuring interactive gameplay and win detection.",
    image: "https://flutterawesome.com/content/images/2022/12/Code-2022-12-50-43.jpg",
    technologies: ["Flutter", "Dart", "Game Logic"],
    highlights: ["Interactive game board", "Turn-based gameplay", "Win and draw detection"],
    repository: "https://github.com/Albarafahed/XO-Game-Flutter",
    icon: "game",
  },
  {
    slug: "memory-math-game",
    title: "Memory Math Game",
    category: "Games",
    description: "An educational mobile game combining memory challenges with basic mathematics.",
    image: "https://is1-ssl.mzstatic.com/image/thumb/PurpleSource221/v4/cd/c1/2d/cdc12d3f-d951-facd-ec8d-ce01bfa2b020/us_minus_t2_1.jpeg/471x1024.jpeg",
    technologies: ["Flutter", "Dart", "Memory Game"],
    highlights: ["Memory-based challenges", "Math exercises", "Interactive gameplay"],
    repository: "https://github.com/Albarafahed/Memory-Math-Game-Flutter",
    icon: "game",
  },
  {
    slug: "rock-paper-scissors",
    title: "Rock Paper Scissors",
    category: "Games",
    description: "A simple interactive Rock Paper Scissors game built with Flutter.",
    image: "https://images.openai.com/static-rsc-4/XAGBeiqdM9hlOsgZVWaba1LOQjyWxMWIIdDYwv0mW_qfMzH61EhG7exmY4OQSFvn3zaH862fsCGXw8R5JVOZgLRw18KzzXa-m_YgsISgoGkUdcftTFuuuQOQwYZvcF56J7ItVptnMlJ6QZHxdX1-cnFqqiGzkiH9jBUxnTZePkfyA7HRuCiu4-_Faq3GM5z5?purpose=inline",
    technologies: ["Flutter", "Dart", "User Interaction"],
    highlights: ["Player choices", "Randomized computer opponent", "Round results"],
    repository: "https://github.com/Albarafahed/Rock-Paper-Scissors-Game-Flutter",
    icon: "game",
  },
  {
    slug: "bmi-calculator",
    title: "BMI Calculator",
    category: "Applications",
    description: "A Flutter mobile application that calculates Body Mass Index from user-provided measurements.",
    image: "https://images.openai.com/static-rsc-4/gJVbNOsy4wi2CdKeWJrG7-6Ct5UGZ-Ts8mO26URJoziu7TyA_WK69rF2MM69Q91ghxVK-dLpNEEbiepIu6zw7seagyjOtdotUyDKr0H6Y_-vsLTJ8UzaOOXtSoA2bn556je1feh-vL1Qr_2abDIlxZw-WmsQSOZyuVvRhvfY2ac?purpose=inline",
    technologies: ["Flutter", "Dart", "Material Design"],
    highlights: ["Height and weight input", "BMI calculation", "Result presentation"],
    repository: "https://github.com/Albarafahed/BMI-Calculator-Flutter",
    icon: "calculator",
  },
  {
    slug: "event-manager",
    title: "Event Manager",
    category: "Applications",
    description: "A Flutter mobile app for creating and organizing event information through a focused application interface.",
    image: "https://cdn.dribbble.com/userupload/46852879/file/1e4c72ba4e1a549aa6bdd48329eefe29.png?resize=%7Bwidth%7Dx%7Bheight%7D&vertical=center",
    technologies: ["Flutter", "Dart", "Event Organization"],
    highlights: ["Event organization", "Event information", "Mobile application workflow"],
    repository: "https://github.com/Albarafahed/Event-Manger-Flutter",
    icon: "tasks",
  },
  {
    slug: "medical-center",
    title: "Medical Center",
    category: "Python Applications",
    description: "A Python desktop application for organizing medical-center records and routine administrative operations.",
    image: "https://images.openai.com/static-rsc-4/kru6-wu9W6sFwxHXXcR6Ct5mERqDhUXeQqg-lI23ON_vPUQj7Cuk9rNMRhijgvG_JRwClqUwLZDt_s1VzrJSsSEln1GdISbZMHe-ASW1lSBqmyqG0uyBCOujZ9u9iFJxUKYWlqPXe7rVPVOFoh-F3MDyKILn2mGhPTWF4k_HUuk?purpose=inline",
    technologies: ["Python", "Desktop Application"],
    highlights: ["Medical center operations", "Python desktop application"],
    repository: "https://github.com/Albarafahed/Medical-Center-Paython-",
    icon: "medical",
  },
  {
    slug: "academic-advisor-ai",
    title: "Academic Advisor AI",
    category: "AI & Machine Learning",
    description: "A Python AI assistant prototype exploring how an AI-supported workflow can help with academic advising and student guidance.",
    image: "https://images.openai.com/static-rsc-4/fPVZauTh3udtjv4KyXni5n4eAUQWZovZa5UYnwqWO_G7pvoViSM4iovilKmUdc5ef4lQTjVn2OW8NUpXf7CpbOESTYfaMgJAz8d0N8-fF9Ea_6IrJIO21Dc626L0m6p0Rq5QV3fB7fDvLaEapyvRueTiiNbXA_o0yMFUk708I_iEyfHS0WwkiWu7MsBIOQpz?purpose=inline",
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
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=85",
    technologies: ["C#", ".NET 8", "Windows Forms", "WMI", "Win32 API", "NAudio"],
    highlights: ["Inspect CPU, memory, Windows, GPU, and display information", "Explore battery, processes, audio devices, and Wi-Fi networks", "Demonstrate native Windows APIs through P/Invoke", "Create Word, Excel, and PowerPoint files and automate Outlook through COM"],
    repository: "https://github.com/Albarafahed/WinSysTools-Windows-Form-CSharp",
    icon: "terminal",
  },
  {
    slug: "predictive-maintenance",
    title: "Predictive Maintenance AI System",
    category: "AI & Machine Learning",
    categories: ["AI & Machine Learning", "Backend", "Frontend"],
    description: "An academic machine-learning system that estimates industrial machine failure probability, classifies operational risk, manages maintenance records, and presents alerts through a web dashboard.",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
    technologies: ["Python", "Scikit-learn", "Pandas", "Flask", "SQLite", "JavaScript"],
    highlights: ["Compare six classification algorithms using stratified cross-validation", "Tune models and select a decision threshold using validation data", "Classify machine risk as Normal, Warning, or Critical", "Manage machines, predictions, maintenance history, alerts, and audit logs"],
    repository: "https://github.com/Albarafahed/Predictive-Maintenance",
    icon: "brain",
  },
  {
    slug: "pool-table-control",
    title: "Pool Table Control",
    category: "C# WinForms",
    description: "A reusable Windows Forms UserControl for managing billiard table sessions, tracking elapsed time, and calculating rental fees in real time.",
    image: "https://images.unsplash.com/photo-1602863777592-8d604eebaf5e?auto=format&fit=crop&w=1200&q=85",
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
    image: "https://images.openai.com/static-rsc-4/D9k1g87YTaPXlmRVxdnGDuY14-W0apZ9xW4tkkmZdl5kocw7eRhqPg3zBasDA47dtnsgUM3Ms01HBfxlTRb9pRN5WHsP9ROaHrEXz9zBI2x5-2Ribdjlqh2TNkyvodn-9thZXHVjijV5NS_cDz2NEuamkB7R9rfkwL7zSbMvLeM?purpose=inline",
    technologies: ["C#", "Windows Forms", "UserControl", "Timer", "Events", "OOP"],
    highlights: ["Simulate Red, Orange, and Green light states", "Run automatic transitions with a configurable timer", "Customize each light duration and display a countdown", "Expose Start and Stop methods", "Raise custom events when each light turns on or off"],
    repository: "https://github.com/Albarafahed/trafic-light-Project",
    icon: "code",
  },
];


