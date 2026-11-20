/* =============================================================================
 *  PORTFOLIO DATA  -  SANEH MANDYAL (FULL STACK & MERN DEVELOPER)
 * ============================================================================= */

const portfolioData = {
  // ===============================
  // SITE / SEO
  // ===============================
  site: {
    title: "Saneh Mandyal | MERN Stack Developer",
    description:
      "Personal portfolio of Saneh Mandyal, a MERN Stack Developer building responsive websites and full-stack web applications.",
    url: "https://sanehmandyal.vercel.app",
  },

  // ===============================
  // PERSONAL INFORMATION
  // ===============================
  personal: {
    name: "Saneh Mandyal",
    logoText: "Saneh Mandyal",
    role: "MERN Stack Developer",
    tagline: "Building responsive websites and full-stack web applications",
    bio: "MERN Stack Developer with hands-on knowledge of React.js, Node.js, Express.js, and MongoDB. Experienced in building responsive, full-stack web applications with secure authentication and RESTful APIs.",
    email: "sanehmandyal@gmail.com",
    gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=sanehmandyal@gmail.com",
    mailHref: "mailto:sanehmandyal@gmail.com",
    phone: "+91 9805340997",
    whatsapp: "https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
    location: "Una, Himachal Pradesh, 177210",
    profileImage: "",
    workspaceImage: "/images/workspace.svg",
    resume: "/resume.pdf",
    resumeFileName: "Saneh_Mandyal_Resume.pdf",
  },

  // ===============================
  // SOCIAL LINKS
  // ===============================
  social: {
    github: "https://github.com/sanehmandyal",
    linkedin: "https://linkedin.com/in/saneh-mandyal-3a8424326",
    whatsapp: "https://wa.me/919805340997?text=Hi%20Saneh%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20connect!",
    gmail: "mailto:sanehmandyal@gmail.com",
    instagram: "",
    twitter: "",
  },

  // ===============================
  // ABOUT
  // ===============================
  about: {
    heading: "About Me",
    paragraphs: [
      "I'm a MERN Stack Developer with hands-on knowledge of React.js, Node.js, Express.js, and MongoDB. Experienced in building responsive, full-stack web applications with secure authentication and RESTful APIs.",
      "Quick learner with a strong interest in frontend and backend development, and experience training others in Full Stack fundamentals.",
    ],
    list: [
      "React.js & Node.js",
      "Express.js & MongoDB",
      "RESTful APIs",
      "JWT Authentication",
      "Tailwind CSS & Bootstrap",
      "Responsive UI Development",
    ],
  },

  // ===============================
  // SKILLS
  // ===============================
  skills: [
    {
      category: "Frontend",
      items: [
        { name: "React.js", icon: "react" },
        { name: "JavaScript", icon: "javascript" },
        { name: "HTML", icon: "html5" },
        { name: "CSS", icon: "css3" },
        { name: "Tailwind CSS", icon: "tailwind" },
        { name: "Bootstrap", icon: "bootstrap" },
      ],
    },
    {
      category: "Backend",
      items: [
        { name: "Node.js", icon: "nodejs" },
        { name: "Express.js", icon: "express" },
        { name: "MongoDB", icon: "mongodb" },
        { name: "RESTful APIs", icon: "api" },
        { name: "JWT Authentication", icon: "jwt" },
      ],
    },
    {
      category: "Tools",
      items: [
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "VS Code", icon: "vscode" },
      ],
    },
  ],

  // ===============================
  // PROJECTS
  // ===============================
  projectFilters: ["All", "Full Stack", "Tour & Travel", "Cleaning & Services", "Management Systems"],

  projects: [
    {
      slug: "institute-management-system",
      title: "Institute Management System",
      category: "MERN Stack Application",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/admin-dashboard.svg",
      description:
        "A full-stack Institute Management System built using React.js, Node.js, Express.js, and MongoDB to manage institutes, students, teachers, and courses with secure role-based authentication.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Axios", "JWT Authentication"],
      features: [
        "Role-Based JWT Authentication",
        "Student Enrollment & Records",
        "Attendance Tracking System",
        "Dashboard Statistics & Analytics",
        "Search & Filter Functionality",
        "Reusable Modular API Services",
      ],
      live: "https://github.com/sanehmandyal/Institute_Management_System",
      github: "https://github.com/sanehmandyal/Institute_Management_System",
      featured: true,
      caseStudy: {
        overview:
          "A comprehensive MERN stack platform designed to streamline administrative workflows, student enrollment, faculty management, and attendance across educational institutions.",
        problem:
          "Traditional institute records were fragmented across paper sheets and basic spreadsheets, creating bottlenecks in student tracking, course enrollment, and attendance records.",
        solution:
          "Engineered a centralized web application with role-based JWT authentication, modular React components, and protected Express/MongoDB APIs for fast record retrieval and management.",
        role: "Full Stack Developer - data modeling, backend authentication middleware, responsive UI design, and API integration.",
        challenges: [
          {
            challenge: "Managing role-based access control for different permission levels (administrators, teachers, and students).",
            solution: "Implemented secure JWT token verification and middleware checking user roles before serving protected endpoints.",
          },
          {
            challenge: "Rendering large student directories and course enrollments without sluggish UI performance.",
            solution: "Built optimized search/filter hooks and debounced query handlers with server-side pagination.",
          },
        ],
        result:
          "Successfully built and maintained as an open-source MERN stack application on GitHub (sanehmandyal/Institute_Management_System).",
        screenshots: ["/images/admin-dashboard.svg"],
      },
    },
    {
      slug: "ai-resume-builder",
      title: "AI Resume Builder",
      category: "MERN Stack Application",
      filters: ["Full Stack"],
      image: "/images/fullstack-app.svg",
      description:
        "An AI-powered resume builder built with React.js, Node.js, Express.js, MongoDB, and OpenAI API, featuring live previews, debounced autosave, and one-click PDF generation.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "OpenAI API", "Tailwind CSS"],
      features: [
        "AI-Generated Summaries & Skills",
        "Live Dynamic Resume Preview",
        "JWT Authentication & Protected Routes",
        "MongoDB-Based Resume Management",
        "Multiple Layout Templates",
        "One-Click PDF Generation (jsPDF & html2canvas)",
      ],
      live: "https://ai-resume-builder-theta-rust.vercel.app",
      github: "https://github.com/sanehmandyal/AI-Resume-Builder",
      featured: true,
      caseStudy: {
        overview:
          "An intelligent full-stack resume engineering application that assists job applicants in building tailored, ATS-ready resumes with AI-generated suggestions.",
        problem:
          "Standard word templates break across document viewers, and writing compelling bullet points and professional summaries is challenging for job seekers.",
        solution:
          "Integrated OpenAI API endpoints for generating role-targeted summaries and bullet points, paired with a debounced live preview and client-side PDF export.",
        role: "Full Stack Developer - API integration, prompt orchestration, JWT authentication flow, and PDF document rendering.",
        challenges: [
          {
            challenge: "Maintaining precise pagination and page-break consistency when exporting to PDF or print.",
            solution: "Applied specialized print stylesheets with CSS paged media rules to ensure clean section splits.",
          },
          {
            challenge: "Ensuring instant UI responsiveness while auto-saving complex resume structures to MongoDB.",
            solution: "Implemented debounced auto-save mutations with optimistic UI state updates.",
          },
        ],
        result:
          "Deployed to production on Vercel with real-time responsive rendering, cloud persistence, and one-click PDF download.",
        screenshots: ["/images/fullstack-app.svg"],
      },
    },
    {
      slug: "ranjit-tour-travels",
      title: "Ranjit Tour & Travels",
      category: "Tour & Travel Platform",
      filters: ["Tour & Travel"],
      image: "/images/projects/ranjit-tour-travels.jpg",
      description:
        "A travel and cab booking platform with interactive tour package showcases, fleet catalogs, pricing estimates, and direct WhatsApp customer inquiries.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Dynamic Tour Package Catalog",
        "Multi-Tier Vehicle Selection",
        "1-Click WhatsApp Booking Funnel",
        "Dynamic Route Distance & Fare Calculator",
        "Customer Reviews Showcase",
      ],
      live: "https://ranjit-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/ranjit-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A modern client travel portal designed for Ranjit Tour & Travels to automate cab inquiries and holiday package requests across Himachal Pradesh, Punjab, and Chandigarh.",
        problem:
          "The agency received unstructured phone inquiries and lacked an online showcase for vehicle tiers, leading to high drop-offs and pricing confusion.",
        solution:
          "Designed a fast, mobile-first booking interface with categorized vehicle fleets (Sedan, SUV, Innova Crysta, Urbania) and direct WhatsApp message generation.",
        role: "Frontend Developer - UI architecture, booking flow, responsive layout, and performance optimization.",
        challenges: [
          {
            challenge: "Optimizing high-resolution destination photography without slowing down mobile page load times.",
            solution: "Implemented lazy loading, modern image compression, and responsive aspect-ratio wrappers.",
          },
        ],
        result:
          "Live at ranjit-tour-travels.vercel.app, driving high daily customer inquiries directly into WhatsApp.",
        screenshots: ["/images/projects/ranjit-tour-travels.jpg", "/images/projects/ranjit-fleet.jpg"],
      },
    },
    {
      slug: "as-cleaning-services",
      title: "AS Cleaning Services",
      category: "Home & Commercial Cleaning",
      filters: ["Cleaning & Services"],
      image: "/images/projects/as-cleaning-services.jpg",
      description:
        "A service booking website for residential and commercial deep cleaning, featuring instant quote requests, service checklists, and customer testimonials.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Framer Motion", "Vite"],
      features: [
        "Categorized Cleaning Services",
        "Before & After Work Showcase",
        "Transparent Tiered Pricing",
        "Direct Contact & Quote Generator",
        "Interactive FAQ Section",
      ],
      live: "https://as-cleaning-services.vercel.app",
      github: "https://github.com/sanehmandyal/AS-Cleaning-Services",
      featured: true,
      caseStudy: {
        overview:
          "A conversion-optimized website for AS Cleaning Services covering sofa cleaning, water tank sanitization, carpet restoration, and deep home cleaning.",
        problem:
          "Homeowners had difficulty gauging cleaning scope and prices, leading to lengthy phone consultations.",
        solution:
          "Structured transparent service cards with included checklists, before/after photography, and instant WhatsApp booking triggers.",
        role: "Frontend Developer - responsive UI, layout styling, form validation, and edge deployment.",
        challenges: [
          {
            challenge: "Structuring extensive service packages without cluttering the mobile view.",
            solution: "Used clean accordion modules and category filter pills to keep navigation effortless.",
          },
        ],
        result:
          "Live at as-cleaning-services.vercel.app with positive client reviews and increased local service inquiries.",
        screenshots: ["/images/projects/as-cleaning-services.jpg", "/images/projects/as-cleaning-sofa.jpg"],
      },
    },
    {
      slug: "vista-tour-travel",
      title: "Vista Tour & Travels",
      category: "Tour & Travel Platform",
      filters: ["Tour & Travel"],
      image: "/images/projects/vista-tour-travel.jpg",
      description:
        "A scenic travel exploration platform tailored for northern India destination packages, featuring mountain expedition itineraries and custom vehicle hiring.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Destination Explorer",
        "Custom Package Builder",
        "Cab & Tempo Booking",
        "Customer FAQ Section",
        "Contact Integration",
      ],
      live: "https://vista-tour-travel.vercel.app",
      github: "https://github.com/sanehmandyal/vista-tour-travel",
      featured: true,
      caseStudy: {
        overview:
          "A comprehensive travel platform focused on curated holiday packages, scenic destinations, and intercity travel logistics.",
        problem:
          "Travelers found standard package portals rigid and wanted clear insight into itinerary stops and vehicle options.",
        solution:
          "Designed modular itinerary breakdowns highlighting day-by-day sightseeing and vehicle tier specifications.",
        role: "Frontend Developer - layout architecture, responsive styling, and fast Vercel edge deployment.",
        challenges: [
          {
            challenge: "Organizing extensive tour itinerary data without overwhelming the mobile view.",
            solution: "Implemented clean progressive disclosure cards and tabbed navigation.",
          },
        ],
        result:
          "Live at vista-tour-travel.vercel.app with positive client feedback regarding ease of navigation.",
        screenshots: ["/images/projects/vista-tour-travel.jpg", "/images/projects/vista-chandigarh.jpg"],
      },
    },
    {
      slug: "noor-tattoo-studio",
      title: "Noor Tattoo Studio",
      category: "Creative & Lifestyle Studio",
      filters: ["Cleaning & Services"],
      image: "/images/projects/noor-tattoo-studio.jpg",
      description:
        "An artistic portfolio and booking inquiry website featuring an immersive dark-theme design, high-resolution artwork galleries, and consultation request workflows.",
      technologies: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
      features: [
        "Dark Aesthetic Gallery",
        "Artist Portfolio Showcase",
        "Hygiene & Safety Guides",
        "Custom Consultation Form",
        "Smooth Scroll Animations",
      ],
      live: "https://noor-tattoo-studio.vercel.app",
      github: "https://github.com/sanehmandyal/noor-tattoo-studio",
      featured: true,
      caseStudy: {
        overview:
          "A bespoke portfolio website crafted for Noor Tattoo Studio, balancing bold visual branding with a seamless consultation booking funnel.",
        problem:
          "The studio lacked a unified showcase for their custom ink work, relying on fragmented social media direct messages that made scheduling consultations disorganized.",
        solution:
          "Created an immersive visual-first web experience with category-filtered flash and custom artwork galleries, coupled with a consultation inquiry form.",
        role: "Frontend UI/UX Developer - concept styling, gallery filters, responsive animations, and deployment.",
        challenges: [
          {
            challenge: "Delivering an expressive dark aesthetic without hurting text readability or image color accuracy.",
            solution: "Fine-tuned color contrast ratios according to WCAG guidelines and implemented subtle backdrop blur accents.",
          },
        ],
        result:
          "Elevated the studio's brand positioning and established an organized funnel for new client bookings.",
        screenshots: ["/images/projects/noor-tattoo-studio.jpg", "/images/projects/noor-artist.jpg"],
      },
    },
    {
      slug: "ajay-tour-travel",
      title: "Ajay Tour & Travels",
      category: "Cab & Tour Booking Service",
      filters: ["Tour & Travel"],
      image: "/images/projects/ajay-tour-travel-1.png",
      description:
        "A taxi and holiday tour booking platform serving Punjab, Himachal Pradesh, and Chandigarh with instant quote generation and 24/7 airport transfer support.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "24/7 Outstation Taxi Booking",
        "Himachal Tour Packages (Shimla, Manali)",
        "Airport & Railway Station Transfers",
        "Verified Professional Drivers",
        "Instant Call & WhatsApp Booking",
      ],
      live: "https://ajay-tour-travel.vercel.app",
      github: "https://github.com/sanehmandyal/ajay-tour-travel",
      featured: true,
      caseStudy: {
        overview:
          "A dedicated cab service web platform built for Ajay Tour & Travels to drive local and outstation taxi bookings across North India.",
        problem:
          "Client relied solely on word of mouth and wanted a search-engine-friendly web presence to capture tourist traffic.",
        solution:
          "Built a fast, single-page application with immediate contact triggers, package breakdowns, and vehicle options.",
        role: "Frontend Developer - complete layout design, WhatsApp automation links, and Vercel hosting setup.",
        challenges: [
          {
            challenge: "Ensuring near-instant page load on spotty 3G/4G networks in hill stations.",
            solution: "Kept the bundle size ultra-lean with tree-shaken Tailwind CSS and pre-optimized graphic assets.",
          },
        ],
        result: "Live at ajay-tour-travel.vercel.app with consistent lead generation.",
        screenshots: ["/images/projects/ajay-tour-travel-1.png"],
      },
    },
    {
      slug: "thakur-tour-travels",
      title: "Thakur Tour & Travels",
      category: "Tour & Travel Platform",
      filters: ["Tour & Travel"],
      image: "/images/projects/thakur-tour-travels-1.jpg",
      description:
        "A specialized pilgrimage and northern hill station tour booking website featuring curated packages for Dharamshala, Manali, Shimla, and Dalhousie.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Himachal Hill Station Expeditions",
        "Temple & Spiritual Circuits",
        "Cab Fleet Overview (Dzire, Ertiga, Innova)",
        "Customer Testimonial Grid",
        "Direct Driver WhatsApp Integration",
      ],
      live: "https://thakur-tour-travels-eight.vercel.app",
      github: "https://github.com/sanehmandyal/thakur-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "Designed and built for Thakur Tour & Travels to promote family vacations, honeymoons, and pilgrimage trips throughout Himachal Pradesh.",
        problem:
          "Tourists needed clear itinerary day-by-day guides before making commitments on tour reservations.",
        solution:
          "Created modular package cards with detailed day-wise schedules, hotel stay information, and cab inclusions.",
        role: "Frontend Developer - responsive web layout, imagery curation, and interactive cards.",
        challenges: [
          {
            challenge: "Presenting large photo galleries without degrading mobile scroll smoothness.",
            solution: "Configured CSS content-visibility and native lazy loading on all destination photography.",
          },
        ],
        result: "Successfully deployed at thakur-tour-travels-eight.vercel.app.",
        screenshots: ["/images/projects/thakur-tour-travels-1.jpg"],
      },
    },
    {
      slug: "rana-tour-travels",
      title: "Rana Tour & Travels",
      category: "Tour & Travel Platform",
      filters: ["Tour & Travel"],
      image: "/images/projects/rana-tour-travels-2.jpg",
      description:
        "An interstate cab and travel agency portal offering one-way drops, round trips, and extended Himalayan expedition packages with dynamic fare estimation.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Node.js", "Express"],
      features: [
        "Kinnaur & Spiti Valley Packages",
        "One-Way Taxi Cab Service",
        "Round-Trip Booking Inquiries",
        "Fare Estimation Calculator",
        "Interactive Route Maps",
      ],
      live: "https://rana-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/rana-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "Engineered a full-featured travel agency portal for Rana Tour & Travels, focusing on long-distance Himalayan adventure routes.",
        problem:
          "Remote circuit travelers frequently needed custom quotes for Kinnaur, Spiti, and Leh road conditions.",
        solution:
          "Engineered an inquiry builder capturing group size, vehicle preference, and starting dates.",
        role: "Full Stack Developer - frontend interface, inquiry routing, and backend inquiry persistence.",
        challenges: [
          {
            challenge: "Supporting both package exploration and immediate point-to-point taxi hiring.",
            solution: "Separated the UI into distinct 'Hire a Cab' and 'Tour Packages' tabs with unified contact actions.",
          },
        ],
        result: "Live at rana-tour-travels.vercel.app with active regional bookings.",
        screenshots: ["/images/projects/rana-tour-travels-2.jpg"],
      },
    },
    {
      slug: "vinod-travel",
      title: "Vinod Tour & Travels",
      category: "Tour & Travel Platform",
      filters: ["Tour & Travel"],
      image: "/images/projects/vinod-travel-1.jpg",
      description:
        "A modern outstation taxi booking website built for Vinod Tour & Travels, providing transparent per-kilometer rates and verified local drivers.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Per-Kilometer Pricing Transparency",
        "Luxury & Budget Fleet Options",
        "Airport Pickup & Drop Booking",
        "Hill Station Driving Specialists",
        "Direct Phone & WhatsApp Hotline",
      ],
      live: "https://vinod-travel.vercel.app",
      github: "https://github.com/sanehmandyal/vinod-travel",
      featured: true,
      caseStudy: {
        overview:
          "A business website crafted for Vinod Tour & Travels to highlight reliable, safe cab services across Chandigarh, Mohali, and Himachal.",
        problem:
          "Competitors in the region lacked mobile-responsive booking websites, creating an opportunity to capture search traffic.",
        solution:
          "Delivered a snappy, modern web app with floating contact hotlines and clear vehicle specifications.",
        role: "Frontend Developer - concept design, responsive implementation, and SEO meta tags.",
        challenges: [
          {
            challenge: "Making phone calling and WhatsApp messaging frictionless on mobile browsers.",
            solution: "Added fixed high-visibility call and chat CTA bars that anchor smoothly on mobile viewports.",
          },
        ],
        result: "Deployed to production at vinod-travel.vercel.app.",
        screenshots: ["/images/projects/vinod-travel-1.jpg"],
      },
    },
    {
      slug: "baglamukhi-tour-travels",
      title: "Baglamukhi Tour & Travels",
      category: "Pilgrimage & Spiritual Tours",
      filters: ["Tour & Travel"],
      image: "/images/projects/thakur-tour-travels-2.jpg",
      description:
        "A dedicated pilgrimage travel portal specializing in Himachal Shaktipeeth circuits including Maa Baglamukhi, Chintpurni, Jwala Ji, and Kangra Devi shrines.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Shaktipeeth Pilgrimage Circuit",
        "Same-Day & Weekend Darshan Packages",
        "Elderly-Friendly Vehicle Fleets",
        "Temple Timing & Aarti Guides",
        "Direct Booking Helpline",
      ],
      live: "https://baglamukhi-tour-travels.vercel.app",
      github: "https://github.com/sanehmandyal/baglamukhi-tour-travels",
      featured: true,
      caseStudy: {
        overview:
          "A specialized portal developed for devotees visiting sacred shrines across Himachal Pradesh with personalized cab arrangements.",
        problem:
          "Pilgrims often struggled to find trustworthy taxi services familiar with temple timings, darshan queues, and hill routes.",
        solution:
          "Structured dedicated tour itineraries with temple visiting tips, hotel halts, and dedicated driver contact.",
        role: "Frontend Developer - custom styling, itinerary content modeling, and rapid edge deployment.",
        challenges: [
          {
            challenge: "Presenting cultural and devotional details with reverence while keeping business funnels sharp.",
            solution: "Blended subtle warm color accents with clear pricing and one-touch WhatsApp reservation buttons.",
          },
        ],
        result: "Live at baglamukhi-tour-travels.vercel.app.",
        screenshots: ["/images/projects/thakur-tour-travels-2.jpg"],
      },
    },
    {
      slug: "professional-glass-cleaning",
      title: "Professional Glass Cleaning",
      category: "Commercial Maintenance",
      filters: ["Cleaning & Services"],
      image: "/images/projects/professional-glass-cleaning-1.jpg",
      description:
        "A commercial and residential glass cleaning showcase highlighting facade washing, high-rise window maintenance, and modern safety equipment.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "High-Rise Facade Glass Cleaning",
        "Commercial Showroom Windows",
        "Safety Equipment & Compliance",
        "Custom Quote Request Form",
        "Project Gallery & Client Reviews",
      ],
      live: "https://professional-glass-cleaning.vercel.app",
      github: "https://github.com/sanehmandyal/Professional-Glass-Cleaning",
      featured: true,
      caseStudy: {
        overview:
          "A service portal crafted for Professional Glass Cleaning to pitch corporate offices, hotels, and homeowners needing streak-free architectural glass maintenance.",
        problem:
          "Client needed to demonstrate compliance with industrial safety gear and showcase large completed corporate projects.",
        solution:
          "Developed visual case study galleries, equipment certifications, and corporate quotation workflows.",
        role: "Frontend Developer - UI layout, gallery viewer, lead capture forms, and performance tuning.",
        challenges: [
          {
            challenge: "Demonstrating cleaning clarity and before/after results without heavy video streaming.",
            solution: "Optimized high-resolution side-by-side photography with interactive comparison sliders.",
          },
        ],
        result: "Live at professional-glass-cleaning.vercel.app.",
        screenshots: ["/images/projects/professional-glass-cleaning-1.jpg"],
      },
    },
    {
      slug: "ak-ro-cleaning",
      title: "AK RO Cleaning & Repair",
      category: "Water Purifier & Home Services",
      filters: ["Cleaning & Services"],
      image: "/images/projects/ro-cleaning-service-1.jpg",
      description:
        "A doorstep water purifier maintenance and repair website with service booking, membrane filter replacement pricing, and emergency technician dispatch.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "All Brand RO Repair & Service",
        "TDS Testing & Membrane Replacement",
        "Transparent Spare Parts Pricing",
        "Doorstep Technician Booking",
        "Same-Day Service Guarantee",
      ],
      live: "https://ak-ro-cleaning.vercel.app",
      github: "https://github.com/sanehmandyal/ak-ro-cleaning",
      featured: true,
      caseStudy: {
        overview:
          "A hyper-local home service portal built for AK RO Cleaning to serve customers needing quick water filter installation, repair, and annual maintenance contracts (AMC).",
        problem:
          "Customers faced long delays and untrustworthy technicians when their water purifiers broke down.",
        solution:
          "Created an instant booking flow with clear price estimates for filter changes, motor repairs, and routine servicing.",
        role: "Frontend Developer - UI architecture, instant WhatsApp booking workflow, and mobile optimization.",
        challenges: [
          {
            challenge: "Making service selection fast on smartphones for customers in urgent need of drinking water repairs.",
            solution: "Placed high-priority 'Book Technician Now' call-to-actions directly above the fold.",
          },
        ],
        result: "Live at ak-ro-cleaning.vercel.app.",
        screenshots: ["/images/projects/ro-cleaning-service-1.jpg"],
      },
    },
    {
      slug: "hospital-management-system",
      title: "Hospital Management System",
      category: "Healthcare & Patient Administration",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/projects/hospital-management.jpg",
      description:
        "A centralized healthcare administrative portal for managing patient records, department appointments, physician rosters, and clinical schedules.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "REST API"],
      features: [
        "Patient Registration Records",
        "Doctor Scheduling System",
        "Department Allocation",
        "Data Filtering & Search",
        "Role-Based Navigation",
      ],
      live: "https://hospital-management-five-delta.vercel.app",
      github: "https://github.com/sanehmandyal/hospital-management",
      featured: true,
      caseStudy: {
        overview:
          "A healthcare operations management application designed to organize clinical scheduling, patient intakes, and departmental records under one intuitive dashboard.",
        problem:
          "Paper-based tracking and fragmented digital sheets led to double-booked consultations and difficult medical history retrieval.",
        solution:
          "Implemented centralized relational data models in MongoDB with RESTful CRUD endpoints for patients, doctors, and appointment slots.",
        role: "Full Stack Developer - data modeling, Express route handling, frontend state management, and dashboard UI.",
        challenges: [
          {
            challenge: "Preventing conflicting appointment bookings for the same doctor across overlapping time slots.",
            solution: "Implemented validation logic in Express middleware checking active bookings before saving records.",
          },
        ],
        result:
          "Reduced scheduling friction and provided a clear, responsive administrative interface accessible across tablet and desktop devices.",
        screenshots: ["/images/projects/hospital-management.jpg"],
      },
    },
    {
      slug: "rs-stack",
      title: "RS Stack Digital Agency",
      category: "Web Development Services",
      filters: ["Full Stack", "Cleaning & Services"],
      image: "/images/projects/rs-stack-1.png",
      description:
        "A modern agency portfolio website presenting full-stack development, mobile UI/UX engineering, and cloud deployment capabilities for business clients.",
      technologies: ["React", "JavaScript", "Tailwind CSS", "Vite"],
      features: [
        "Comprehensive Tech Stack Showcase",
        "Client Project Case Studies",
        "Pricing & Engagement Models",
        "Consultation Scheduling Funnel",
        "Interactive Performance Metrics",
      ],
      live: "https://rs-stack.vercel.app",
      github: "https://github.com/sanehmandyal/RS-Stack",
      featured: true,
      caseStudy: {
        overview:
          "Built a sleek corporate web presence for RS Stack to showcase custom web engineering, frontend modernization, and REST API development services.",
        problem:
          "Needed a modern, high-credibility digital storefront to pitch international and domestic software development contracts.",
        solution:
          "Architected a responsive single-page experience emphasizing production delivery, clean code standards, and transparent client engagement tiers.",
        role: "Frontend Developer - brand design, component library, animations, and Vercel edge deployment.",
        challenges: [
          {
            challenge: "Balancing interactive animation effects with lightning-fast initial load times.",
            solution: "Utilized lightweight CSS keyframes and optimized vector SVG assets for minimal runtime overhead.",
          },
        ],
        result: "Live at rs-stack.vercel.app.",
        screenshots: ["/images/projects/rs-stack-1.png"],
      },
    },
    {
      slug: "quiz-platform",
      title: "Interactive Quiz Platform",
      category: "MERN Stack Application",
      filters: ["Full Stack"],
      image: "/images/fullstack-app.svg",
      description:
        "An interactive full-stack assessment portal featuring timed quizzes, dynamic score calculation, answer review explanations, and category management.",
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
      features: [
        "Timed Assessment Engine",
        "Dynamic Question Bank by Category",
        "Instant Scoring & Performance Analytics",
        "Answer Review with Detailed Explanations",
        "Leaderboard & Result History",
      ],
      live: "https://github.com/sanehmandyal",
      github: "https://github.com/sanehmandyal",
      featured: true,
      caseStudy: {
        overview:
          "An educational assessment web application engineered to conduct multiple-choice tests with real-time timers and automated evaluation.",
        problem:
          "Manual test grading was time-consuming and gave students delayed feedback on their conceptual weak points.",
        solution:
          "Created a responsive React frontend paired with an Express/MongoDB backend providing instant question delivery, server-side timer enforcement, and immediate score breakdowns.",
        role: "Full Stack Developer - data schema design, countdown timers, evaluation logic, and responsive UI.",
        challenges: [
          {
            challenge: "Preventing client-side inspection of correct answers in the browser dev tools.",
            solution: "Kept answer keys strictly server-side, evaluating submissions on API request and returning results upon completion.",
          },
        ],
        result: "Created and tested as an interactive full-stack application.",
        screenshots: ["/images/fullstack-app.svg"],
      },
    },
    {
      slug: "student-result-management-system",
      title: "Student Result Management System",
      category: "Academic Records System",
      filters: ["Management Systems", "Full Stack"],
      image: "/images/admin-dashboard.svg",
      description:
        "A comprehensive student academic records portal enabling administrators to manage course enrollments, subject grading, and generate student grade cards.",
      technologies: ["Node.js", "Express.js", "MongoDB", "React.js", "Tailwind CSS"],
      features: [
        "Student & Roll Number Management",
        "Subject-Wise Mark Entry",
        "Automated Percentage & GPA Calculation",
        "Print-Ready Grade Sheet Generation",
        "Protected Admin Authentication",
      ],
      live: "https://github.com/sanehmandyal",
      github: "https://github.com/sanehmandyal",
      featured: true,
      caseStudy: {
        overview:
          "An administrative web system built to automate grade compilation and student report card generation for schools and educational academies.",
        problem:
          "Manual grade calculation across semesters was error-prone and paper report cards were difficult to regenerate.",
        solution:
          "Engineered an automated calculation engine on Express/MongoDB that validates marks, computes class standings, and renders printable report cards.",
        role: "Full Stack Developer - database architecture, mark validation logic, and frontend dashboard.",
        challenges: [
          {
            challenge: "Handling variable grading criteria and subject weightings across different academic programs.",
            solution: "Designed flexible schema structures allowing custom passing thresholds and percentage formulas.",
          },
        ],
        result: "Built and verified as an academic management solution.",
        screenshots: ["/images/admin-dashboard.svg"],
      },
    },
  ],

  // ===============================
  // SERVICES  ("What I Can Help With")
  // ===============================
  services: {
    heading: "What I Can Help With",
    subheading: "Services I provide to help businesses and individuals establish and grow their online presence.",
    items: [
      {
        icon: "globe",
        title: "Business Websites",
        description: "Clean and modern websites for small businesses and professionals.",
        technologies: ["React.js", "Tailwind CSS", "Responsive Design"],
      },
      {
        icon: "plane",
        title: "Tour & Travel Websites",
        description: "Booking and showcase platforms for travel agencies.",
        technologies: ["React.js", "Node.js", "Express.js", "MongoDB"],
      },
      {
        icon: "sparkles",
        title: "Service Websites",
        description: "Lead-generating websites for service providers.",
        technologies: ["React.js", "Tailwind CSS", "Form Handling"],
      },
      {
        icon: "layers",
        title: "Full Stack Applications",
        description: "Web applications built using MongoDB, Express, React, Node.js.",
        technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
      },
      {
        icon: "dashboard",
        title: "Admin Dashboards",
        description: "Simple dashboards to manage content, bookings or records.",
        technologies: ["React.js", "REST APIs", "MongoDB"],
      },
      {
        icon: "refresh",
        title: "Website Redesign",
        description: "Updating existing websites for better mobile design and performance.",
        technologies: ["Performance", "Modern UI", "SEO"],
      },
    ],
  },

  // ===============================
  // DEVELOPMENT PROCESS
  // ===============================
  process: {
    heading: "How I Work",
    subheading: "A simple 4-step process from requirements to launch.",
    steps: [
      {
        number: "01",
        title: "Understand",
        description: "Learn about your requirements and project goals.",
      },
      {
        number: "02",
        title: "Design",
        description: "Create a simple, clean layout focused on usability.",
      },
      {
        number: "03",
        title: "Develop",
        description: "Build the application using modern full stack technologies.",
      },
      {
        number: "04",
        title: "Deploy",
        description: "Launch the website and make sure everything runs smoothly.",
      },
    ],
  },

  // ===============================
  // EXPERIENCE
  // ===============================
  experience: {
    heading: "Experience & Education",
    items: [
      {
        period: "June 2026 - Sept 2026",
        title: "Full Stack Trainer",
        company: "WhiteHat Coders, Mohali, Punjab",
        points: [
          "Taught programming languages and tools related to Full Stack Development to trainee groups.",
          "Assisted in conducting MERN Stack training sessions covering React.js, Node.js, Express.js, and MongoDB.",
          "Guided students through practical sessions, project builds, presentations, and coding exercises.",
        ],
      },
      {
        period: "May 2026 - June 2026",
        title: "Frontend Developer",
        company: "Click Design Solution, Zirakpur, Punjab",
        points: [
          "Built responsive user interfaces using React.js, HTML, CSS, JavaScript, and Tailwind CSS.",
          "Developed reusable UI components and improved frontend performance.",
          "Used Git and GitHub for version control and team collaboration.",
        ],
      },
      {
        period: "Aug 2025 - March 2026",
        title: "MERN Stack Developer (Training)",
        company: "Excellence Technology",
        points: [
          "Worked on full-stack web applications using MongoDB, Express.js, React.js, and Node.js.",
          "Created RESTful APIs for user authentication, CRUD operations, and backend services.",
          "Built responsive user interfaces using HTML, CSS, Tailwind CSS, and Bootstrap.",
        ],
      },
    ],
    education: [
      {
        period: "2025 · 7.51 CGPA",
        title: "B.Sc. (Computer Science)",
        institution: "Maharana Pratap Govt. College, Amb, Una",
      },
      {
        period: "2022 · 83.5%",
        title: "Senior Secondary (12th), PCM",
        institution: "Govt. Sen. Sec. School, Amb, Una",
      },
      {
        period: "2020 · 85.6%",
        title: "Matriculation (10th)",
        institution: "H.P. Board",
      },
    ],
  },

  // ===============================
  // CONTACT
  // ===============================
  contact: {
    heading: "Let's Work Together",
    subheading: "Have a project or idea? Feel free to get in touch.",
    projectTypes: [
      "Business Website",
      "Tour & Travel Website",
      "Service Website",
      "Full Stack Application",
      "Admin Dashboard",
      "Website Redesign",
      "Other",
    ],
  },

  // ===============================
  // FOOTER
  // ===============================
  footer: {
    description:
      "MERN Stack Developer building responsive websites and full-stack web applications.",
    copyrightYear: 2026,
  },
};

export default portfolioData;
