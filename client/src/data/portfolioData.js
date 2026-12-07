/* =============================================================================
 *  PORTFOLIO DATA - SANEH MANDYAL (MERN STACK DEVELOPER & FREELANCER)
 * ============================================================================= */

const portfolioData = {
  site: {
    title: "Saneh Mandyal | MERN Stack Developer & Freelancer",
    description:
      "Portfolio of Saneh Mandyal, a BSc Computer Science graduate and MERN Stack Developer building responsive websites and web applications.",
    url: "https://saneh-delta.vercel.app",
  },

  personal: {
    name: "Saneh Mandyal",
    logoText: "Saneh Mandyal",
    role: "MERN Stack Developer · Freelancer",
    heroHeading: "Hi, I'm Saneh. I build websites that work for your business.",
    bio: "I develop responsive websites and web applications for businesses and individuals. From business websites to custom web features, I focus on clean design, useful functionality, and a good experience across devices.",
    email: "sanehmandyal@gmail.com",
    gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=sanehmandyal@gmail.com",
    mailHref: "mailto:sanehmandyal@gmail.com",
    phone: "+91 9805340997",
    whatsapp:
      "https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
    location: "Una, Himachal Pradesh, 177210",
    degree: "B.Sc. Computer Science (2025)",
    college: "Maharana Pratap Govt. College, Amb, Una",
    resume: "/resume.pdf",
    resumeFileName: "Saneh_Mandyal_Resume.pdf",
  },

  social: {
    github: "https://github.com/sanehmandyal",
    linkedin: "https://linkedin.com/in/saneh-mandyal-3a8424326",
    whatsapp:
      "https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
    gmail: "mailto:sanehmandyal@gmail.com",
  },

  about: {
    heading: "About Me",
    paragraphs: [
      "I'm a BSc Computer Science graduate and a MERN Stack Developer.",
      "I enjoy building websites that are useful, easy to navigate, and simple to manage. My work includes business websites, travel websites, and web applications.",
      "Through my projects, I've worked with frontend development, backend APIs, database integration, and responsive layouts.",
      "I'm currently growing my freelance work and looking to collaborate with clients who need a developer for their website or web application.",
    ],
  },

  services: {
    heading: "Services",
    subheading: "Practical web development services for small businesses, startups, and individuals.",
    items: [
      {
        title: "Business Websites",
        description:
          "Websites for small businesses to showcase their services, information, and contact details.",
      },
      {
        title: "Frontend Development",
        description:
          "Responsive and user-friendly interfaces built with React.js, JavaScript, HTML, and CSS.",
      },
      {
        title: "MERN Stack Development",
        description:
          "Web applications using React, Node.js, Express.js, and MongoDB.",
      },
      {
        title: "Admin Panel Development",
        description:
          "Admin panels that allow website owners to manage content, images, services, and other website information.",
      },
      {
        title: "Website Improvements",
        description:
          "Fixing layout issues, updating existing websites, and adding new features.",
      },
    ],
  },

  skills: [
    {
      category: "Frontend",
      items: [
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
        { name: "JavaScript", icon: "javascript" },
        { name: "React.js", icon: "react" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", icon: "nodejs" },
        { name: "Express.js", icon: "express" },
        { name: "REST APIs", icon: "api" },
      ],
    },
    {
      category: "Database",
      items: [
        { name: "MongoDB", icon: "mongodb" },
        { name: "Mongoose", icon: "mongodb" },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "vscode" },
        { name: "Postman", icon: "postman" },
      ],
    },
  ],

  projectFilters: [
    "All",
    "Full Stack",
    "Tour & Travel",
    "Cleaning & Services",
    "Management Systems",
  ],

  projects: [
    {
      slug: "ai-resume-builder",
      title: "AI Resume Builder",
      badge: "Personal Project",
      category: "MERN Stack Application",
      filters: ["Full Stack"],
      image: "/images/fullstack-app.svg",
      description:
        "A web application designed to help users create and manage their resumes. The project includes resume-related functionality and a user-friendly interface.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      features: [
        "Resume creation and editing interface",
        "Live resume preview",
        "User authentication with JWT",
        "Saving resumes in MongoDB",
        "PDF export",
      ],
      live: "https://ai-resume-builder-theta-rust.vercel.app",
      github: "https://github.com/sanehmandyal/AI-Resume-Builder",
      featured: true,
      caseStudy: {
        overview:
          "A full-stack personal project built to help users create, edit, and export resumes using a structured form and live preview.",
        problem:
          "Formatting resumes manually in document editors takes time and often breaks layout spacing across devices.",
        solution:
          "Built a React frontend connected to an Express and MongoDB backend so users can save resume data and export a clean layout.",
        role: "Full Stack Developer - frontend form layout, backend API routes, authentication, and database integration.",
        challenges: [
          {
            challenge: "Keeping the live resume preview synced with form edits without unnecessary re-renders.",
            solution: "Structured the form state cleanly and saved updates to MongoDB with controlled API calls.",
          },
        ],
        result: "Deployed on Vercel with working user accounts, saved resume entries, and PDF download.",
        screenshots: ["/images/fullstack-app.svg"],
      },
    },
    {
      slug: "institute-management-system",
      title: "Institute Management System",
      badge: "Practice Project",
      category: "MERN Stack Application",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/admin-dashboard.svg",
      description:
        "A full-stack management application built with React.js, Node.js, Express.js, and MongoDB to organize student, teacher, and course records.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
      features: [
        "Role-based JWT authentication",
        "Student and teacher record management",
        "Course enrollment tracking",
        "Attendance management",
        "Search and filter controls",
      ],
      live: "https://github.com/sanehmandyal/Institute_Management_System",
      github: "https://github.com/sanehmandyal/Institute_Management_System",
      featured: true,
      caseStudy: {
        overview:
          "A practice MERN stack project created to learn how to structure multi-role dashboards, protected routes, and CRUD operations in MongoDB.",
        problem:
          "Managing student directories, teacher assignments, and attendance records in separate files makes data hard to look up.",
        solution:
          "Built a unified dashboard with Express REST APIs, MongoDB collections, and role-checked JWT middleware.",
        role: "Full Stack Developer - schema design, Express authentication middleware, and React dashboard views.",
        challenges: [
          {
            challenge: "Separating permissions between admin, teacher, and student views.",
            solution: "Added JWT verification middleware to validate user roles before returning protected data.",
          },
        ],
        result: "Published as an open-source practice repository on GitHub.",
        screenshots: ["/images/admin-dashboard.svg"],
      },
    },
    {
      slug: "ranjit-tour-travels",
      title: "Ranjit Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/ranjit-tour-travels.jpg",
      description:
        "A website for a travel business to display destinations, travel services, and vehicle options for customers.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Tour package sections",
        "Vehicle fleet display",
        "Responsive mobile layout",
        "Direct WhatsApp and phone contact links",
      ],
      live: "https://ranjit-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/ranjit-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A responsive website built for a travel and cab service to present tour routes, vehicle categories, and contact information clearly.",
        problem:
          "Customers needed an easy way to browse available vehicles and tour destinations from their phone before calling or messaging.",
        solution:
          "Organized the site into clear package sections, vehicle cards, and direct WhatsApp and phone contact buttons.",
        role: "Frontend Developer - layout structure, responsive styling, and deployment on Vercel.",
        challenges: [
          {
            challenge: "Keeping destination photos sharp while keeping the layout clean on mobile screens.",
            solution: "Used consistent aspect-ratio containers and responsive grids across viewports.",
          },
        ],
        result: "Deployed live on Vercel with mobile-friendly navigation and direct contact links.",
        screenshots: ["/images/projects/ranjit-tour-travels.jpg", "/images/projects/ranjit-fleet.jpg"],
      },
    },
    {
      slug: "as-cleaning-services",
      title: "AS Cleaning Services",
      badge: "Website Project",
      category: "Cleaning Services Website",
      filters: ["Cleaning & Services"],
      image: "/images/projects/as-cleaning-services.jpg",
      description:
        "A business website that presents cleaning services, explains the available services, and helps customers contact the business.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Service categories and descriptions",
        "FAQ section for common questions",
        "Responsive mobile and desktop layout",
        "Direct phone and WhatsApp contact",
      ],
      live: "https://as-cleaning-services.vercel.app",
      github: "https://github.com/sanehmandyal/AS-Cleaning-Services",
      featured: true,
      caseStudy: {
        overview:
          "A website built for a home and commercial cleaning service covering sofa, carpet, water tank, and deep home cleaning.",
        problem:
          "Visitors needed a straightforward summary of what cleaning services are offered and how to reach the team.",
        solution:
          "Created clear service cards, structured FAQ answers, and visible contact links across all screen sizes.",
        role: "Frontend Developer - UI layout, responsive styling, and deployment.",
        challenges: [
          {
            challenge: "Displaying multiple cleaning service categories without crowding smaller mobile screens.",
            solution: "Organized services into clean sections with readable spacing and expandable FAQ items.",
          },
        ],
        result: "Deployed live on Vercel for easy browsing on desktop and mobile devices.",
        screenshots: ["/images/projects/as-cleaning-services.jpg", "/images/projects/as-cleaning-sofa.jpg"],
      },
    },
    {
      slug: "vista-tour-travel",
      title: "Vista Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/vista-tour-travel.jpg",
      description:
        "A website for a travel business to display northern India destination packages, vehicle options, and customer contact details.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Destination and package sections",
        "Vehicle hire options",
        "FAQ section",
        "Contact integration",
      ],
      live: "https://vista-tour-travel.vercel.app",
      github: "https://github.com/sanehmandyal/vista-tour-travel",
      featured: true,
      caseStudy: {
        overview:
          "A travel showcase website presenting holiday destinations, vehicle categories, and travel inquiry contact options.",
        problem:
          "Travelers looking for regional trips wanted a clear overview of destinations and vehicle choices in one place.",
        solution:
          "Structured destination cards, itinerary summaries, and direct contact links in a responsive layout.",
        role: "Frontend Developer - layout architecture, responsive CSS, and Vercel deployment.",
        challenges: [
          {
            challenge: "Organizing detailed destination information cleanly on mobile viewports.",
            solution: "Grouped package details into scannable cards with consistent spacing.",
          },
        ],
        result: "Deployed live at vista-tour-travel.vercel.app.",
        screenshots: ["/images/projects/vista-tour-travel.jpg", "/images/projects/vista-chandigarh.jpg"],
      },
    },
    {
      slug: "noor-tattoo-studio",
      title: "Noor Tattoo Studio",
      badge: "Website Project",
      category: "Business Website",
      filters: ["Cleaning & Services"],
      image: "/images/projects/noor-tattoo-studio.jpg",
      description:
        "A portfolio and inquiry website for a tattoo studio featuring an artwork gallery, studio information, and a consultation inquiry form.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Artwork gallery display",
        "Artist and studio overview",
        "Hygiene information section",
        "Consultation inquiry form",
      ],
      live: "https://noor-tattoo-studio.vercel.app",
      github: "https://github.com/sanehmandyal/noor-tattoo-studio",
      featured: true,
      caseStudy: {
        overview:
          "A dark-themed showcase website built to display tattoo artwork, studio hygiene details, and inquiry options.",
        problem:
          "Potential visitors needed a single place to browse past artwork and ask about appointments instead of searching social posts.",
        solution:
          "Built a structured gallery and consultation inquiry section with readable contrast on dark backgrounds.",
        role: "Frontend Developer - page design, gallery layout, and deployment.",
        challenges: [
          {
            challenge: "Maintaining readable text contrast over a dark studio theme.",
            solution: "Paired dark surfaces with clear light typography and subtle section borders.",
          },
        ],
        result: "Deployed live at noor-tattoo-studio.vercel.app.",
        screenshots: ["/images/projects/noor-tattoo-studio.jpg", "/images/projects/noor-artist.jpg"],
      },
    },
    {
      slug: "ajay-tour-travel",
      title: "Ajay Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/ajay-tour-travel-1.png",
      description:
        "A website for a taxi and tour business serving Punjab, Himachal Pradesh, and Chandigarh with service details and direct contact options.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Outstation taxi and tour sections",
        "Himachal route highlights",
        "Vehicle options overview",
        "Direct phone and WhatsApp links",
      ],
      live: "https://ajay-tour-travel.vercel.app",
      github: "https://github.com/sanehmandyal/ajay-tour-travel",
      featured: true,
      caseStudy: {
        overview:
          "A responsive website built for a regional cab and tour operator to present routes, fleet options, and booking contact details.",
        problem:
          "Customers needed a quick way to check route coverage and reach the business on mobile.",
        solution:
          "Built a lightweight single-page website with route listings and one-tap phone and WhatsApp buttons.",
        role: "Frontend Developer - layout implementation, contact integration, and Vercel hosting.",
        challenges: [
          {
            challenge: "Keeping the website fast on mobile connections.",
            solution: "Built with minimal dependencies and clean Tailwind CSS utility styles.",
          },
        ],
        result: "Deployed live at ajay-tour-travel.vercel.app.",
        screenshots: ["/images/projects/ajay-tour-travel-1.png"],
      },
    },
    {
      slug: "thakur-tour-travels",
      title: "Thakur Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/thakur-tour-travels-1.jpg",
      description:
        "A travel website showcasing hill station and pilgrimage routes across Dharamshala, Manali, Shimla, and Dalhousie.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Hill station route information",
        "Pilgrimage circuit details",
        "Vehicle fleet overview",
        "Direct WhatsApp contact link",
      ],
      live: "https://thakur-tour-travels-eight.vercel.app",
      github: "https://github.com/sanehmandyal/thakur-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A website presenting family tour packages, hill routes, and cab availability across Himachal Pradesh.",
        problem:
          "Visitors wanted clear package details and vehicle choices before reaching out.",
        solution:
          "Created structured tour cards with route summaries and direct contact links.",
        role: "Frontend Developer - responsive web layout and component structure.",
        challenges: [
          {
            challenge: "Presenting multiple route packages neatly on smaller mobile screens.",
            solution: "Used clean single-column mobile cards expanding into multi-column desktop grids.",
          },
        ],
        result: "Deployed live at thakur-tour-travels-eight.vercel.app.",
        screenshots: ["/images/projects/thakur-tour-travels-1.jpg"],
      },
    },
    {
      slug: "rana-tour-travels",
      title: "Rana Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/rana-tour-travels-2.jpg",
      description:
        "A travel website presenting cab services, round-trip routes, and Himachal tour packages with inquiry forms.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Node.js", "Express.js"],
      features: [
        "Kinnaur and Spiti route showcases",
        "One-way and round-trip cab information",
        "Trip inquiry form",
        "Responsive layout",
      ],
      live: "https://rana-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/rana-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A travel portal featuring regional taxi services and mountain route packages.",
        problem:
          "Travelers needed separate sections for quick cab inquiries and longer tour packages.",
        solution:
          "Separated cab services and tour packages into distinct sections with clear inquiry options.",
        role: "Full Stack Developer - frontend layout and inquiry form handling.",
        challenges: [
          {
            challenge: "Supporting both cab hire and tour package browsing clearly.",
            solution: "Organized sections with clear headings and shared contact actions.",
          },
        ],
        result: "Deployed live at rana-tour-travels.vercel.app.",
        screenshots: ["/images/projects/rana-tour-travels-2.jpg"],
      },
    },
    {
      slug: "vinod-travel",
      title: "Vinod Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/vinod-travel-1.jpg",
      description:
        "A cab and travel service website presenting vehicle choices, pricing details, and direct phone or WhatsApp contact.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Vehicle category listings",
        "Airport pickup and drop details",
        "Outstation cab information",
        "Direct call and WhatsApp buttons",
      ],
      live: "https://vinod-travel.vercel.app",
      github: "https://github.com/sanehmandyal/vinod-travel",
      featured: true,
      caseStudy: {
        overview:
          "A responsive business website presenting taxi and travel services across Chandigarh, Mohali, and Himachal Pradesh.",
        problem:
          "Visitors needed quick access to vehicle types and direct calling from mobile phones.",
        solution:
          "Built a responsive layout with vehicle cards and clear phone and WhatsApp contact actions.",
        role: "Frontend Developer - layout design, responsive styling, and deployment.",
        challenges: [
          {
            challenge: "Making contact actions easy to reach on mobile screens.",
            solution: "Placed clear call and WhatsApp links in both the main section and mobile layout.",
          },
        ],
        result: "Deployed live at vinod-travel.vercel.app.",
        screenshots: ["/images/projects/vinod-travel-1.jpg"],
      },
    },
    {
      slug: "baglamukhi-tour-travels",
      title: "Baglamukhi Tour & Travels",
      badge: "Website Project",
      category: "Tour & Travel Website",
      filters: ["Tour & Travel"],
      image: "/images/projects/thakur-tour-travels-2.jpg",
      description:
        "A travel website dedicated to Himachal pilgrimage routes including Maa Baglamukhi, Chintpurni, Jwala Ji, and Kangra Devi.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Shaktipeeth temple route listings",
        "Day-trip and weekend options",
        "Vehicle details for family groups",
        "Direct booking contact links",
      ],
      live: "https://baglamukhi-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/baglamukhi-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A travel website created to share temple tour routes and cab options across Himachal Pradesh.",
        problem:
          "Visitors planning temple visits needed clear route information and easy driver contact.",
        solution:
          "Listed temple circuits, trip options, and direct phone/WhatsApp contact details.",
        role: "Frontend Developer - styling, route content layout, and deployment.",
        challenges: [
          {
            challenge: "Keeping multiple temple route descriptions clear and easy to skim.",
            solution: "Used structured cards with concise route highlights and contact buttons.",
          },
        ],
        result: "Deployed live at baglamukhi-tour-travels.vercel.app.",
        screenshots: ["/images/projects/thakur-tour-travels-2.jpg"],
      },
    },
    {
      slug: "professional-glass-cleaning",
      title: "Professional Glass Cleaning",
      badge: "Website Project",
      category: "Cleaning Services Website",
      filters: ["Cleaning & Services"],
      image: "/images/projects/professional-glass-cleaning-1.jpg",
      description:
        "A business website that presents glass and facade cleaning services, explains available work, and helps customers request quotes.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Commercial and residential glass services",
        "Service overview cards",
        "Work photo gallery",
        "Contact and quote form",
      ],
      live: "https://professional-glass-cleaning.vercel.app",
      github: "https://github.com/sanehmandyal/Professional-Glass-Cleaning",
      featured: true,
      caseStudy: {
        overview:
          "A service website built to explain commercial facade, showroom, and residential window cleaning services.",
        problem:
          "Customers needed a clear visual overview of cleaning work and an easy way to send an inquiry.",
        solution:
          "Created a service breakdown, image gallery, and direct contact section.",
        role: "Frontend Developer - page layout, image gallery, and deployment.",
        challenges: [
          {
            challenge: "Displaying work photos cleanly across mobile and desktop screens.",
            solution: "Configured responsive grid galleries with consistent aspect ratios.",
          },
        ],
        result: "Deployed live at professional-glass-cleaning.vercel.app.",
        screenshots: ["/images/projects/professional-glass-cleaning-1.jpg"],
      },
    },
    {
      slug: "ak-ro-cleaning",
      title: "AK RO Cleaning & Repair",
      badge: "Website Project",
      category: "Cleaning Services Website",
      filters: ["Cleaning & Services"],
      image: "/images/projects/ro-cleaning-service-1.jpg",
      description:
        "A service website presenting water purifier cleaning, filter replacement, and repair details with easy customer contact.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "RO repair and servicing overview",
        "Filter replacement information",
        "Service list with clear descriptions",
        "Direct phone and WhatsApp contact",
      ],
      live: "https://ak-ro-cleaning.vercel.app",
      github: "https://github.com/sanehmandyal/ak-ro-cleaning",
      featured: true,
      caseStudy: {
        overview:
          "A local service website for water purifier installation, servicing, and filter replacement.",
        problem:
          "Homeowners looking for RO servicing needed clear service details and quick phone contact.",
        solution:
          "Listed repair and maintenance services clearly with prominent call and WhatsApp links.",
        role: "Frontend Developer - responsive layout, service sections, and deployment.",
        challenges: [
          {
            challenge: "Ensuring visitors on mobile can immediately find contact details.",
            solution: "Placed clear service summaries and direct contact buttons near the top of the page.",
          },
        ],
        result: "Deployed live at ak-ro-cleaning.vercel.app.",
        screenshots: ["/images/projects/ro-cleaning-service-1.jpg"],
      },
    },
    {
      slug: "hospital-management-system",
      title: "Hospital Management System",
      badge: "Practice Project",
      category: "Web Application",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/projects/hospital-management.jpg",
      description:
        "A web application built to organize patient records, department views, doctor schedules, and appointment listings.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "REST API"],
      features: [
        "Patient record tables",
        "Doctor schedule views",
        "Department navigation",
        "Search and filtering",
      ],
      live: "https://hospital-management-five-delta.vercel.app",
      github: "https://github.com/sanehmandyal/hospital-management",
      featured: true,
      caseStudy: {
        overview:
          "A practice management interface built to organize patient entries, doctors, and appointment schedules in a web dashboard.",
        problem:
          "Tracking appointments and department records across separate tables makes schedule checks slow.",
        solution:
          "Created a structured dashboard interface with filterable patient and appointment views.",
        role: "Developer - interface design, state handling, and deployment.",
        challenges: [
          {
            challenge: "Keeping multi-column patient and schedule tables readable on smaller viewports.",
            solution: "Used responsive Bootstrap grid layouts and scrollable table containers.",
          },
        ],
        result: "Deployed live on Vercel as a practice web project.",
        screenshots: ["/images/projects/hospital-management.jpg"],
      },
    },
    {
      slug: "rs-stack",
      title: "RS Stack",
      badge: "Personal Project",
      category: "Web Showcase",
      filters: ["Full Stack", "Cleaning & Services"],
      image: "/images/projects/rs-stack-1.png",
      description:
        "A personal web development showcase website built with React and Tailwind CSS to practice responsive layout and component design.",
      technologies: ["React.js", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Service and stack sections",
        "Responsive grid layout",
        "Reusable React components",
        "Contact section",
      ],
      live: "https://rs-stack.vercel.app",
      github: "https://github.com/sanehmandyal/RS-Stack",
      featured: true,
      caseStudy: {
        overview:
          "A personal frontend project created to practice multi-section layout design and reusable React components.",
        problem:
          "Practicing clean layout alignment, spacing, and mobile responsiveness across multiple sections.",
        solution:
          "Built modular React sections styled with Tailwind CSS and deployed to Vercel.",
        role: "Frontend Developer - component structure, styling, and deployment.",
        challenges: [
          {
            challenge: "Maintaining consistent spacing across mobile, tablet, and desktop breakpoints.",
            solution: "Standardized container widths and responsive utility classes.",
          },
        ],
        result: "Deployed live at rs-stack.vercel.app.",
        screenshots: ["/images/projects/rs-stack-1.png"],
      },
    },
    {
      slug: "quiz-platform",
      title: "Interactive Quiz Platform",
      badge: "Practice Project",
      category: "MERN Stack Application",
      filters: ["Full Stack"],
      image: "/images/fullstack-app.svg",
      description:
        "A full-stack quiz application built with React, Node.js, Express, and MongoDB featuring timed questions and automatic score calculation.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      features: [
        "Timed multiple-choice quizzes",
        "Question bank stored in MongoDB",
        "Automatic score calculation",
        "Answer review screen",
      ],
      live: "https://github.com/sanehmandyal",
      github: "https://github.com/sanehmandyal",
      featured: true,
      caseStudy: {
        overview:
          "A practice MERN stack application for running multiple-choice quizzes with countdown timers and score summaries.",
        problem:
          "Building an interactive quiz flow that tracks timer state and evaluates answers on the server.",
        solution:
          "Implemented question endpoints in Express/MongoDB with server-side answer validation and a React quiz UI.",
        role: "Full Stack Developer - MongoDB schemas, Express API routes, and React quiz interface.",
        challenges: [
          {
            challenge: "Keeping answer keys out of client-side JavaScript state.",
            solution: "Evaluated submitted answers on the Express backend before returning final scores.",
          },
        ],
        result: "Built and tested locally as a MERN stack practice project.",
        screenshots: ["/images/fullstack-app.svg"],
      },
    },
    {
      slug: "student-result-management-system",
      title: "Student Result Management System",
      badge: "Practice Project",
      category: "MERN Stack Application",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/admin-dashboard.svg",
      description:
        "A practice management application using React, Node.js, Express, and MongoDB for storing student marks and generating grade summaries.",
      technologies: ["Node.js", "Express.js", "MongoDB", "React.js", "Tailwind CSS"],
      features: [
        "Student and roll number records",
        "Subject-wise mark entry",
        "Percentage calculation",
        "Protected admin login",
      ],
      live: "https://github.com/sanehmandyal",
      github: "https://github.com/sanehmandyal",
      featured: true,
      caseStudy: {
        overview:
          "A practice full-stack project designed to manage student marks, compute percentages, and display printable grade summaries.",
        problem:
          "Organizing subject marks per student and validating score inputs cleanly.",
        solution:
          "Built Express/MongoDB CRUD endpoints with validation and a React form and result summary view.",
        role: "Full Stack Developer - backend routes, database schema, and frontend UI.",
        challenges: [
          {
            challenge: "Handling different subjects and marks validation cleanly.",
            solution: "Structured student result schemas with range validation on the server.",
          },
        ],
        result: "Built and tested as a MERN stack practice application.",
        screenshots: ["/images/admin-dashboard.svg"],
      },
    },
  ],

  contact: {
    heading: "Have a project in mind?",
    subheading:
      "If you need a website for your business or want to improve an existing web application, feel free to get in touch.",
    note: "Tell me a little about your project, and we can discuss what you need.",
    projectTypes: [
      "Business Website",
      "Frontend Development",
      "MERN Stack Application",
      "Admin Panel Development",
      "Website Improvements",
      "Other",
    ],
  },

  footer: {
    description:
      "BSc Computer Science graduate & MERN Stack Developer building responsive websites and web applications.",
    copyrightYear: 2026,
  },
};

export default portfolioData;
