import {} from "lucide-react";

export const personalInfo = {
  name: "Abdalrahman Hosny",
  title: "Frontend Developer | React.js & Angular Specialist",
  email: "abdalrahmanhosny2368@gmail.com",
  phone: "+201013503789",
  location: "Cairo, Egypt",
  github: "https://github.com/Abdalrahman-hosny",
  linkedin: "https://www.linkedin.com/in/abdalrahaman-hosny-9aaa26264/",
  about: `I'm a passionate Frontend developer with a strong foundation in modern web technologies. I specialize in building elegant, responsive interfaces and scalable applications. My expertise includes crafting RESTful APIs, integrating third-party services, and optimizing applications for the best user experience. I believe in writing clean, maintainable code that not only works but is also easy for others to understand and build upon. I am always striving to enhance my skills and enjoy solving problems collaboratively with teams. Every project is an opportunity to learn something new and push the boundaries of what's possible on the web.`,
};

export const skills = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Angular",
    "Bootstrap",
    "Node.js",
    "Git",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Redux Toolkit",
    "Framer Motion",
    "Material UI",
    "Ant Design",
    "Formik",
    "Yup",
    "Axios",
    "JWT",
    "OOP",
    "Responsive Design",
  ],
  tools: [
    "Git & GitHub",
    "Figma",
    "RESTful APIs",
    "Vercel / Netlify",
    "Postman",
    "Redux Toolkit",
    "Context API",
  ],
  cs: [
    "Data Structures & Algorithms",
    "Design Patterns",
    "Database Fundamentals",
    "Object-Oriented Programming",
  ],
  soft: [
    "Creative Problem-Solving",
    "Modern Technologies",
    "Fast Delivery",
    "User Experience Focus",
    "Teamwork",
    "Self-Learning",
    "Critical Thinking",
    "Attention to Detail",
  ],
};

export const projects = [
  {
    title: "Malaeb",
    subtitle: "Football pitch booking, live",
    description: "Pitch booking from governorate to markaz to pitch with start time and duration, server-side conflict checks, owner accounts with approval, and an admin dashboard for pitches, pricing and per-page SEO.",
    tech: ["Next.js", "React", "PostgreSQL", "Tailwind CSS", "Paymob"],
    github: "",
    demo: "https://ahgzly-malaeb.vercel.app",
    image: "/projects/malaeb.png",
    caseStudy: "ahgzly",
    details: "Live product with a real backend: bookings, conflicts and ownership are enforced on the server. Payments run in Paymob test mode, so no money is collected.",
  },
  {
    title: "Masar",
    subtitle: "Full-stack learning platform",
    description: "Six grades, 27 subjects and 162 lessons in a database, lesson navigation with completion, server-graded quizzes with per-question review, and a teacher dashboard with a lesson editor.",
    tech: ["Next.js", "React", "TypeScript", "SQLite / libSQL", "Tailwind CSS"],
    github: "https://github.com/Abdalrahman-hosny/masar",
    demo: "https://m-asar.vercel.app",
    image: "/projects/masar.png",
    caseStudy: "masar",
    details: "Deployed with a seeded demo database. SQLite in development, hosted libSQL in production. Student and teacher sides, three roles, scrypt-hashed passwords and HttpOnly sessions.",
  },
  {
    title: "Taraddod",
    subtitle: "Arabic storefront and admin console",
    description: "Server-side filtering, search and pagination over 199 products in 10 categories, per-variant stock, coupons, checkout across Egypt's 27 governorates with a simulated payment step, order tracking and a full admin console.",
    tech: ["Next.js", "React", "TypeScript", "SQLite / libSQL", "Tailwind CSS", "zod"],
    github: "https://github.com/Abdalrahman-hosny/taraddod",
    demo: "https://trdd.vercel.app",
    image: "/projects/taraddod.png",
    caseStudy: "taraddod",
    details: "Deployed. SQLite in development, hosted libSQL in production, real licensed product photography. Checkout is simulated: no payment provider is connected.",
  },
  {
    title: "Dr. Ahmed Hosny",
    subtitle: "Physiotherapy clinic, live",
    description: "Arabic clinic site for a physiotherapist: therapeutic exercise programmes, appointment booking and direct WhatsApp contact.",
    tech: ["React", "Vite", "CSS"],
    github: "",
    demo: "https://dr-ahmedhosny.vercel.app",
    image: "/projects/drhosny.png",
    details: "Live Arabic clinic site with exercise programmes and appointment booking.",
  },
  {
    title: "Arab Stone",
    subtitle: "Natural stone company, live",
    description: "Arabic site for a natural stone company: stone types, services, company profile and contact, on a gold-on-black editorial layout.",
    tech: ["React", "Vite", "CSS"],
    github: "",
    demo: "https://arab-stone.vercel.app",
    image: "/projects/arabstone.png",
    details: "Live Arabic site for a natural stone company with stone types, services and company profile.",
  },
  {
    title: "Thanweya Store",
    subtitle: "Educational e-commerce for secondary-school books",
    description: "An educational e-commerce platform for secondary school books and study materials. Features a modern dark-themed UI, shopping cart functionality, teacher codes system, and seamless user experience for students and educators.",
    tech: ["React", "JavaScript", "Bootstrap"],
    github: "",
    demo: "https://thanwiastore.com",
    image: "/projects/thanweya-store.svg",
    caseStudy: "thanweya-store",
    details: "An educational e-commerce platform for secondary school books and study materials. Features a modern dark-themed UI with responsive design, shopping cart functionality, teacher codes system, social media integration, and seamless user experience for students and educators. Includes e-commerce features, teacher codes, and modern UI/UX.",
  },
  {
    title: "One Plus",
    subtitle: "Mobile store, live",
    description: "Arabic mobile store for phones, accessories and smart devices: category browsing, offers, cart, favourites and order tracking, with a dark-mode toggle and an English switch.",
    tech: ["React", "Redux Toolkit", "Bootstrap", "Firebase"],
    github: "",
    demo: "https://1oneplus.net",
    image: "/projects/oneplus.png",
    details: "Live Arabic storefront at 1oneplus.net for phones, accessories and smart devices, with categories, offers, cart, favourites and order history behind Firebase auth.",
  },
  {
    title: "Perfume System",
    subtitle: "Perfume POS and accounting dashboard",
    description: "Point-of-sale and accounting dashboard for a perfume store: touch cashier with cart and payment, inventory across oils, alcohol and bottles, a mixing lab for custom recipes, CRM and reports.",
    tech: ["React", "Vite", "Bootstrap", "Recharts"],
    github: "",
    demo: "https://prefeum-system-henna.vercel.app",
    image: "/projects/perfume-pos.png",
    details: "Arabic RTL dashboard for a luxury perfume store: sales overview with charts, touch POS, inventory and low-stock alerts, recipe builder with live cost calculation, customers with loyalty points, reports and staff performance. Runs on mock data, ready for a backend.",
  },
  {
    title: "Mashora",
    subtitle: "Consulting platform front end",
    description: "Consulting platform front end with a dark dashboard layout, live market widgets and Arabic content sections.",
    tech: ["React", "Vite", "CSS"],
    github: "",
    demo: "",
    image: "/projects/mashora2.png",
    details: "Consulting platform front end with a dark dashboard layout and market widgets. Its deployment currently stalls on a loading screen, so no live link is shown.",
  },
  {
    title: "Fresh Cart",
    subtitle: "Angular e-commerce front end",
    description: "Angular storefront wired to REST APIs: product listing, cart and checkout flows, authentication and a responsive Bootstrap layout.",
    tech: ["Angular", "TypeScript", "Bootstrap", "REST API"],
    github: "https://github.com/Abdalrahman-hosny/Fresh-Cart-Website",
    demo: "https://fresh-cart-website-chi.vercel.app",
    image: "/projects/freshcart2.png",
    details: "Angular e-commerce front end with REST API integration, cart and checkout flows and authentication. The demo opens on its sign-in screen.",
  },
  {
    title: "Yummy",
    subtitle: "Recipe discovery app",
    description: "Recipe browser that pulls from a food API: search, category filters and a detail view, built with plain JavaScript and jQuery.",
    tech: ["HTML", "Bootstrap", "JavaScript", "jQuery", "REST API"],
    github: "",
    demo: "https://yummyfood-ten.vercel.app",
    image: "/projects/yummy2.png",
    details: "Recipe app backed by a public food API with search, category filtering and a detail view.",
  },
  {
    title: "Alif Lam Meem Academy",
    subtitle: "Quran academy landing page",
    description: "Arabic landing page for a Quran memorisation academy: programme cards, teacher profiles and enrolment call to action.",
    tech: ["HTML", "Bootstrap", "JavaScript", "jQuery", "Swiper"],
    github: "https://github.com/Abdalrahman-hosny/alf-lam-mem-landing",
    demo: "https://alf-lam-mem-landing.vercel.app",
    image: "/projects/alf2.png",
    details: "Arabic academy landing page with programme cards, a Swiper carousel and enrolment call to action.",
  },
];



export const experience = [
  {
    role: "Front-End Developer",
    company: "Barmaja Tech",
    duration: "06/2025 – 05/2026",
    location: "Giza, Egypt",
    points: [
      "Built and maintained responsive interfaces in React and Angular for client projects, from Figma designs to shipped pages.",
      "Fixed UI defects and improved existing screens, focusing on layout correctness and responsiveness.",
      "Integrated front ends with REST APIs and worked alongside the team on delivery.",
    ],
  },
  {
    role: "Part-Time Front-End Developer",
    company: "Optima Software Solutions",
    duration: "",
    location: "",
    points: [
      "Developed reusable UI components that lifted user engagement by 25%.",
      "Integrated front end with RESTful APIs, cutting data loading time by 40%.",
      "Optimised application performance to a 92 Lighthouse score.",
    ],
  },
];

export const education = {
  degree: "BSc in Computers and Information",
  university: "Beni Suef University",
  duration: "10/2021 – 06/2025",
  location: "Beni Suef, Egypt",
  details: "GPA 3.85 — Excellent. Coursework in software development, data structures and web technologies.",
};

export const certifications = [
  "Front-End Development Certification — DEPI (03/2024 – 09/2024)",
  "Front-End Diploma, React.js — Route Academy (2023)",
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Work", href: "/work" },
  { name: "Experience", href: "/experience" },
];

export const heroContent = {
  intro: "Hello, I'm",
  description:
    "Passionate about creating elegant, efficient, and user-friendly web applications using modern technologies like React, TypeScript, and Angular.",
  btnProject: "View Projects",
  btnContact: "Let's Talk",
};

export const aboutContent = {
  badge: "About Me",
  titlePrefix: "I'm",
  highlights: [
    { label: "Creative", desc: "Creative problem-solving approach" },
    { label: "Modern", desc: "Modern technologies and best practices" },
    { label: "Fast", desc: "Fast delivery and reliable communication" },
    { label: "UX Focus", desc: "Focus on user experience and design" },
  ],
  skillsTitle: "Technical Expertise",
  skillsDesc: "A comprehensive overview of my technical skills and professional experience",
};

export const experienceContent = {
  badge: "Experience & Education",
  title: "My Journey",
  workTitle: "Experience",
  educationTitle: "Education",
  achievementsTitle: "Certifications",
};

export const projectsContent = {
  badge: "My Projects",
  title: "Showcasing my latest work and creative solutions",
  description: "Showcasing my latest work and creative solutions",
  btnDetails: "View Details",
  btnGithub: "GitHub",
  btnDemo: "Live Demo",
};

export const contactContent = {
  badge: "Get In Touch",
  title: "Contact Me",
  subtitle: "Let's Build Something Amazing Together",
  description:
    "Ready to bring your ideas to life? I'm here to help you create stunning web experiences that make a lasting impression.",
  btnSend: "Send Message",
  formEmail: "Email Address",
  formMessage: "Your Message",
  successTitle: "Message Sent!",
  successDesc: "Thanks for reaching out! I'll get back to you soon.",
};
