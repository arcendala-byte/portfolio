
import type { PortfolioData } from "@/types/portfolio";
import luxuryEstatePreview from "./luxury_estate.png";
import utuhisaniPreview from "./utuhisaniwins.jpg.png";
import kenyaInsiderPreview from "./kenya_insider.png";
import counterfeitCurrencyPreview from "./counterfeit.jpg.png";
import studykenyaPreview from "./study_kenya.jpg.png";
import cecmkuPreview from "./cecmku.png";

/**
 * PORTFOLIO CONTENT
 *
 * Single source of truth for portfolio content.
 * Replace remaining placeholders before publishing.
 * Only include verified project details, experience, and results.
 */
export const portfolio: PortfolioData = {
  accentColor: "#E8B04B",

  profile: {
    fullName: "Arc",
    displayName: "Arc",
    monogram: "AN",
    title: "Software Engineer",

    shortBio:
      "I build web applications with a focus on practical problem-solving, intuitive interfaces, and maintainable code.",

    longBio: [
      "I'm Arcel Ndala, a software developer interested in building useful digital products that solve real-world problems. My work includes web application development, frontend engineering, and application functionality.",

      "I focus on creating clear user experiences, writing maintainable code, and choosing technologies that fit each project's requirements. I enjoy developing projects that bring together functionality, usability, and thoughtful design.",
    ],

    location: "Nairobi, Kenya", // Confirm before publishing
    email: "arcendala@gmail.com",
    availability: "Open to selected opportunities",

    specialties: [
      "Web Development",
      "Frontend Engineering",
      "Backend Development",
      "Full-Stack Development",
      "Mobile App Development",
      "UI/UX Implementation",
    ],
  },

  social: [
    {
      label: "Email",
      href: "mailto:arcendala@gmail.com",
      icon: "mail",
    },
    {
      label: "GitHub",
      href: "https://github.com/arcendala-byte",
      icon: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: "linkedin",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/arc_ndala/",
      icon: "instagram",
    },
  ],

  navigation: [
    { label: "Home", href: "#home", sectionId: "home" },
    { label: "About", href: "#about", sectionId: "about" },
    { label: "Work", href: "#work", sectionId: "work" },
    { label: "Create", href: "#create", sectionId: "create" },
    { label: "Process", href: "#process", sectionId: "process" },
    { label: "Archive", href: "#archive", sectionId: "archive" },
    { label: "Skills", href: "#expertise", sectionId: "expertise" },
    { label: "Experience", href: "#experience", sectionId: "experience" },
    { label: "Contact", href: "#contact", sectionId: "contact" },
  ],

  skills: [
    {
      category: "Programming Languages",
      items: [
        "Python",
        "JavaScript",
        "TypeScript",
        "PHP",
        "Dart",
      ],
    },
    {
      category: "Frontend",
      items: [
        "HTML",
        "CSS",
        "React",
        "Next.js",
        "Tailwind CSS",
      ],
    },
    {
      category: "Mobile Development",
      items: [
        "Flutter",
        "React Native",
      ],
    },
    {
      category: "Backend",
      items: [
        "Node.js",
        "Express",
        "Laravel",
        "REST APIs",
      ],
    },
    {
      category: "Databases",
      items: [
        "MySQL",
        "PostgreSQL",
        "MongoDB",
        "SQLite",
      ],
    },
    {
      category: "Backend Services",
      items: [
        "Supabase",
        "Firebase",
      ],
    },
    {
      category: "DevOps & Deployment",
      items: [
        "Docker",
        "Git",
        "GitHub",
        "GitHub Actions",
        "Vercel",
        "Netlify",
      ],
    },
    {
      category: "UI/UX & Interaction",
      items: [
        "Responsive Web Design",
        "UI Implementation",
        "Accessibility",
      ],
    },
    {
      category: "Development Tools",
      items: [
        "VS Code",
        "Postman",
        "XAMPP",
      ],
    },
  ],

  projects: [
    {
      slug: "utuhisaniwins",
      title: "UtuhisaniWins",

      description:
        "A community-support website built with Next.js and TypeScript, focused on presenting the organization's work and providing a donation interface.",

      category: "Web",
      year: "2026", // Verify the project year

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "PayPal Integration",
      ],

      imageSrc: utuhisaniPreview,
      imageAlt: "Screenshot of the UtuhisaniWins community-support website",

      liveUrl: "https://utuhisaniwins.com/",
      repoUrl: undefined,

      featured: true,

      caseStudy: {
        overview:
          "A web project focused on presenting a community-support organization's work and providing visitors with an accessible online experience.",

        problem:
          "The website aims to communicate the organization's mission and make information about supporting its work easier to access.",

        role:
          "Developer working on the website interface and application functionality. Update this description to reflect the exact responsibilities completed.",

        approach:
          "Developed with Next.js and TypeScript, using reusable components and a structured application layout. The project includes a donation interface and PayPal integration work.",

        decisions: [
          "Used reusable components to organize the interface and support maintainability.",
          "Developed a configurable donation interface with currency selection and a PayPal integration workflow.",
        ],

        results: undefined,
        isPlaceholder: true,
      },
    },
        {
      slug: "study-kenya-hub",
      title: "Study Kenya Hub",

      description:
        "A centralized education and student-support platform designed to help international and local students explore universities, admission requirements, and academic resources in Kenya.",

      category: "Platform",
      year: "2025", // Update with exact year if needed

      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
      ],

      imageSrc: studykenyaPreview,
      imageAlt: "Study Kenya Hub education platform interface",

      liveUrl: "https://study-kenya-platform.vercel.app/",
      repoUrl: undefined,

      featured: true,

      caseStudy: {
        overview:
          "Study Kenya Hub is a centralized web platform built to simplify higher education discovery and student onboarding in Kenya. It brings together university directories, program details, admission guidance, and practical living resources in one accessible interface.",

        problem:
          "Prospective students—especially international applicants—often struggle to navigate fragmented university websites, unclear admission requirements, and scattered relocation information when planning to study in Kenya.",

        role:
          "Full-stack developer responsible for product architecture, UI/UX implementation, content structuring, and deployment.",

        approach:
          "Built a fast, responsive web application with Next.js and TypeScript, organizing institutional data and step-by-step student guides into intuitive, searchable views.",

        decisions: [
          "Structured academic programs, institutions, and application guides into clear, scannable categories for quick comparison.",
          "Designed a responsive, mobile-first layout so prospective students can easily browse resources across devices.",
          "Implemented reusable UI components with Tailwind CSS to maintain visual consistency and simplify future content expansion.",
        ],

        results: undefined,
        isPlaceholder: false,
      },
    },


    {
      slug: "counterfeit-currency-detection",
      title: "Counterfeit Currency Detection System",

      description:
        "A software project exploring image analysis and machine learning for identifying potentially counterfeit currency.",

      category: "AI / ML",
      year: "2023", // Verify the project year

      technologies: [
        "Python",
        "Machine Learning",
        "Computer Vision",
      ],

      imageSrc: counterfeitCurrencyPreview,
      imageAlt: "Preview of the counterfeit currency detection system",

      liveUrl: undefined,
      repoUrl: undefined,

      featured: true,

      caseStudy: {
        overview:
          "A project exploring how image analysis and machine learning could be applied to currency classification.",

        problem:
          "The project concerns distinguishing genuine currency from potentially counterfeit notes using image-based information.",

        role:
          "Replace this text with your verified contribution to data preparation, programming, model development, or evaluation.",

        approach:
          "Document the actual dataset, image-processing techniques, model, implementation, and evaluation methods used.",

        decisions: [
          "Describe the model or image-processing method actually implemented.",
          "Document the evaluation process and any known limitations.",
        ],

        results: undefined,
        isPlaceholder: true,
      },
    },

    {
  slug: "cecmku-election-portal",
  title: "CECMKU Election Portal",

  description:
    "A secure online election platform designed for the Congolese Students Community at Mount Kenya University, enabling voter registration, candidate applications, and transparent student elections.",

  category: "Web",

  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "Prisma",
    "MySQL"
  ],

  imageSrc: cecmkuPreview,
  imageAlt:
    "CECMKU online election portal featuring candidate profiles and election management",

  liveUrl: "https://cecmku.top/",

  featured: true,

  caseStudy: {
    overview:
      "CECMKU is an online election management platform developed for the Congolese Students Community at Mount Kenya University (MKU). It digitizes the student election process through a centralized platform for voter registration, candidate applications, election administration, and results publication.",

    problem:
      "Traditional student election processes can involve manual registration, administrative challenges, limited transparency, and difficulties managing election information. The community needed a centralized digital platform to make elections more accessible, organized, and transparent.",

    role:
      "Full-stack developer responsible for designing, developing, and deploying the election platform.",

    approach:
      "Developed a responsive web application with dedicated experiences for voters, candidates, and election administrators. Implemented authentication, candidate registration, election management, ballot functionality, and results publication.",

    decisions: [
      "Designed role-based access for administrators and voters.",
      "Implemented secure authentication and voter registration.",
      "Developed candidate application and approval workflows.",
      "Built election administration and ballot management features.",
      "Created a responsive interface for desktop and mobile devices."
    ],

    isPlaceholder: false,
  },
},

        {
      slug: "kenya-insider",
      title: "Kenya Insider",

      description:
        "A locally informed travel and experience-booking platform designed to connect visitors with authentic destinations, curated cultural tours, and personalized trip planning across Kenya.",

      category: "Platform",
      year: "2026", // Update if launched earlier

      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Supabase",
      ],

      imageSrc: kenyaInsiderPreview,
      imageAlt: "Preview of the Kenya Insider travel platform",

      liveUrl: "https://vercel.app",
      repoUrl: undefined,

      featured: true,

      caseStudy: {
        overview:
          "Kenya Insider is a travel discovery and trip-planning platform built to help visitors experience Kenya beyond traditional safaris. It features curated local experiences, regional destination guides, dual-currency pricing (KES and USD), arrival support via Kenya Welcome, and custom itinerary planning backed by Supabase.",

        problem:
          "Travelers and international visitors often rely on generic tour packages that miss authentic local culture, neighborhood experiences, and practical arrival logistics when exploring Kenya.",

        role:
          "Full-stack developer responsible for UI/UX implementation, Supabase backend integration, database architecture, authentication, and deployment.",

        approach:
          "Built a full-stack web application using Next.js, TypeScript, and Tailwind CSS with Supabase powering user authentication, experience data, booking inquiries, and newsletter subscriptions.",

        decisions: [
          "Integrated Supabase for user authentication (sign-in/registration), database storage, and managing experience booking and custom trip inquiries.",
          "Organized experiences by travel rhythm and regional destination (Nairobi, Maasai Mara, Amboseli, Naivasha, Diani, Mombasa, Lamu, and Watamu) for intuitive discovery.",
          "Displayed transparent pricing in both KES and USD alongside duration details to serve both local and international travelers.",
          "Added a dedicated 'Kenya Welcome' arrival-support flow and travel journal subscription backed by structured data persistence.",
        ],

        results: undefined,
        isPlaceholder: false,
      },
    },


    
    {
      slug: "luxury-estate-website",
      title: "Luxury Estate Website",

      description:
        "A website project focused on presenting luxury real estate online.",

      category: "Web",

      technologies: [],

      imageSrc: luxuryEstatePreview,
      imageAlt: "Luxury Estate website featuring a modern residence",

      liveUrl: "https://luxury-estate-three.vercel.app/",

      featured: true,

      caseStudy: {
        overview: "A luxury estate website project.",

        problem:
          "The project focuses on a web experience for luxury real estate.",

        role: "Project contributor.",

        approach:
          "A live website is available for exploring the current experience.",

        decisions: [],
        isPlaceholder: true,
      },
    },
  ],

 

 
experience: [
  {
    period: "2026 – Present",
    organization: "Independent Projects",
    role: "Web Developer / Software Engineer",
    description:
      "Build responsive web applications and digital experiences, combining frontend development, backend integration, and practical problem-solving. My work includes developing UtuhisaniWins, a nonprofit website supporting education, healthcare, and community initiatives in Kenya.",
    achievements: [
      "Developed responsive interfaces using Next.js, React, TypeScript, and Tailwind CSS.",
      "Implemented a PayPal donation workflow with server-side order creation, payment capture, validation, and support for USD, EUR, and CHF.",
      "Built and refined reusable UI components, navigation, animated sections, project galleries, and mobile-friendly layouts.",
      "Worked across a portfolio of web projects, including UtuhisaniWins, Study Kenya Hub, AgriLink, and a luxury estate website.",
      "Used Git and GitHub for version control, and worked with environment variables, API routes, and deployment workflows."
    ]
  }
],
  education: [
    {
      period: "Year — Year",
      institution: "Your Institution Name",
      qualification: "Your Actual Degree or Qualification",
      description:
        "Add your actual field of study and relevant academic projects.",
    },
  ],
};
