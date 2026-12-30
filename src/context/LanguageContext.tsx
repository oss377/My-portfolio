'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface ServiceItem {
  title: string;
  description: string;
}

interface FactItem {
  label: string;
  value: string;
}

interface Translation {
  home: {
    title: string;
    description: string;
    cta: string;
    greeting: string;
    roles: string[];
    available: string;
    viewWork: string;
    downloadCv: string;
    scroll: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    longDescription: string;
    role: string;
    factsTitle: string;
    facts: FactItem[];
    servicesTitle: string;
    services: ServiceItem[];
  };
  projects: {
    eyebrow: string;
    title: string;
    description: string;
    technologies: string;
    techLabel: string;
    code: string;
    liveDemo: string;
    details: string;
    comingSoon: string;
    close: string;
    sourceNote: string;
    filters: { all: string; web: string; mobile: string };
    typeWeb: string;
    typeMobile: string;
    list: { title: string; description: string; technologies: string[] }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    infoTitle: string;
    available: string;
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    description2: string;
    connect: string;
    linkedin: string;
    telegram: string;
    formTitle: string;
    nameLabel: string;
    emailInputLabel: string;
    companyLabel: string;
    messageLabel: string;
    sendButton: string;
    sending: string;
    successMessage: string;
    errorMessage: string;
    validationName: string;
    validationEmail: string;
    validationMessage: string;
    validationLength: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    description: string;
    clickHint: string;
    all: string;
    categories: { [key: string]: string };
    proficiency: string;
    levels: { [key: number]: string };
    close: string;
    list: { name: string; description: string; category: string; proficiency: number }[];
  };
  stats: {
    eyebrow: string;
    title: string;
    subtitle: string;
    years: string;
    projects: string;
    clients: string;
    technologies: string;
  };
  newsletter: {
    eyebrow: string;
    title: string;
    description: string;
    placeholder: string;
    button: string;
    success: string;
    note: string;
    invalid: string;
  };
  footer: {
    aboutTitle: string;
    aboutDescription: string;
    navigationTitle: string;
    connectTitle: string;
    contactTitle: string;
    builtWith: string;
    copyright: (year: number) => string;
  };
  navbar: {
    titles: string[];
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    hireMe: string;
  };
  resume: string;
  language: string;
  switchTo: (lang: string) => string;
}

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: Translation;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Translation> = {
  en: {
    home: {
      title: 'Welcome to My Portfolio',
      description:
        'I am Aweke Adisie, a passionate web & mobile app developer turning bold ideas into fast, elegant digital products.',
      cta: 'Explore My Work',
      greeting: "Hello, I'm",
      roles: ['Web Developer', 'Mobile App Developer', 'Problem Solver'],
      available: 'Available for freelance work',
      viewWork: 'View My Work',
      downloadCv: 'Download CV',
      scroll: 'Scroll to explore',
    },
    about: {
      eyebrow: 'Who I am',
      title: 'About Me',
      description: 'A quick look at my journey, what drives me, and how I can help bring your idea to life.',
      longDescription:
        'I am Aweke Adisie, a Computer Science graduate from Woldia University, driven by a passion for crafting innovative web and mobile applications. With expertise in Next.js, React Native, Java and other modern web technologies, I have built user-focused solutions like a cinema ticketing app and an online course platform, delivering seamless digital experiences. My work focuses on creating intuitive, scalable applications that solve real-world problems.',
      role: 'Web & Mobile App Developer',
      factsTitle: 'Quick Facts',
      facts: [
        { label: 'Based in', value: 'Addis Ababa, Ethiopia' },
        { label: 'Education', value: 'BSc in Computer Science, Woldia University' },
        { label: 'Focus', value: 'Web · Mobile Apps' },
        { label: 'Status', value: 'Open to new opportunities' },
      ],
      servicesTitle: 'What I do',
      services: [
        {
          title: 'Web Development',
          description: 'Fast, responsive and scalable web apps built with Next.js, React, TypeScript and Tailwind CSS.',
        },
        {
          title: 'Mobile Development',
          description: 'Cross-platform iOS and Android apps built with React Native and Expo.',
        },
      ],
    },
    projects: {
      eyebrow: 'Selected work',
      title: 'My Projects',
      description: 'Real products I have designed and built — explore the details and try the live demos.',
      technologies: 'Technologies:',
      techLabel: 'Technologies used',
      code: 'Code',
      liveDemo: 'Live Demo',
      details: 'Details',
      comingSoon: 'Coming Soon',
      close: 'Close',
      sourceNote: 'Source code available on request',
      filters: { all: 'All Projects', web: 'Web Apps', mobile: 'Mobile Apps' },
      typeWeb: 'Web Application',
      typeMobile: 'Mobile Application',
      list: [
        {
          title: 'Restaurant Management App',
          description:
            'A collaborative restaurant management application with QR code ordering, real-time menu updates and table management. Built with Next.js and Firebase for responsive, scalable and secure operations.',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
        },
        {
          title: 'Online Course Sales Website',
          description:
            'An online training center and course marketplace where learners can browse, enroll in and purchase courses online. Built with Next.js and Firebase for a fast, smooth purchasing experience.',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
        },
        {
          title: 'Cinema Ticketing System',
          description:
            'A full-featured ticketing platform with movie listings, seat selection, real-time booking and secure payment integration. Includes a responsive UI and an admin dashboard for managing screenings and sales.',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
        },
        {
          title: 'Gym Management System',
          description:
            'A responsive gym website with dark/light mode, smooth animations, membership plans, Chapa payment integration and a strong, search-friendly structure.',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
        },
        {
          title: 'EthioCinema Mobile App',
          description:
            'A React Native movie ticketing app for iOS and Android with movie listings, seat selection, secure checkout and a smooth, responsive interface.',
          technologies: ['React Native', 'Expo', 'Firebase', 'Framer Motion'],
        },
      ],
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Get In Touch',
      description: "Have a project in mind or just want to say hi? Let's talk — I usually reply within 24 hours.",
      infoTitle: 'Contact Information',
      available: 'Currently available for new projects',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      locationValue: 'Addis Ababa, Ethiopia',
      description2:
        "I'm excited to discuss new opportunities, creative projects or potential collaborations. Pick whichever way suits you best.",
      connect: 'Connect with me',
      linkedin: 'LinkedIn',
      telegram: 'Telegram',
      formTitle: 'Send me a message',
      nameLabel: 'Your Name',
      emailInputLabel: 'Your Email',
      companyLabel: 'Organization Name',
      messageLabel: 'Your Message',
      sendButton: 'Send Message',
      sending: 'Sending...',
      successMessage: "Message sent successfully! I'll get back to you soon.",
      errorMessage: 'Failed to send message. Please try again or email me directly.',
      validationName: 'Please enter your name',
      validationEmail: 'Please enter a valid email address',
      validationMessage: 'Please enter your message',
      validationLength: 'Message cannot exceed {0} characters',
    },
    skills: {
      eyebrow: 'Toolbox',
      title: 'My Skills',
      description: 'The technologies and tools I use every day to design, build and ship impactful products.',
      clickHint: 'Click any skill to see how I use it',
      all: 'All',
      categories: {
        frontend: 'Frontend Development',
        backend: 'Backend Development',
        mobile: 'Mobile Development',
        database: 'Database & Storage',
        tools: 'Tools & Services',
      },
      proficiency: 'Proficiency',
      levels: {
        1: 'Beginner',
        2: 'Basic',
        3: 'Intermediate',
        4: 'Advanced',
        5: 'Expert',
      },
      close: 'Close',
      list: [
        {
          name: 'React',
          description:
            'I build dynamic single-page apps with reusable components, hooks for state management and API integrations for real-time data.',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'React Native',
          description:
            'I develop cross-platform mobile apps with Expo, native modules and responsive UIs that feel at home on both iOS and Android.',
          category: 'mobile',
          proficiency: 4,
        },
        {
          name: 'Next.js',
          description:
            'I leverage SSR and SSG for great SEO, API routes for full-stack features and the App Router for fast, scalable applications.',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'TypeScript',
          description:
            'I add type safety across projects, model complex data with interfaces and keep large codebases maintainable and bug-resistant.',
          category: 'frontend',
          proficiency: 4,
        },
        {
          name: 'Tailwind CSS',
          description:
            'I rapidly prototype responsive designs, build consistent design systems and deliver polished dark-mode ready interfaces.',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'PostgreSQL',
          description:
            'I design normalized relational schemas, write efficient SQL queries, tune indexes and manage reliable data for full-stack applications.',
          category: 'database',
          proficiency: 4,
        },
        {
          name: 'MongoDB',
          description:
            'I model flexible document data, build aggregation pipelines and integrate NoSQL storage into modern web applications.',
          category: 'database',
          proficiency: 4,
        },
        {
          name: 'Node.js',
          description:
            'I create RESTful APIs with Express, add real-time features with Socket.io and build scalable server-side services.',
          category: 'backend',
          proficiency: 4,
        },
        {
          name: 'Firebase',
          description:
            'I implement authentication, real-time Firestore databases, file storage, hosting and serverless cloud functions.',
          category: 'backend',
          proficiency: 4,
        },
        {
          name: 'Java',
          description:
            'I develop robust enterprise and Android applications using object-oriented design and Spring Boot.',
          category: 'mobile',
          proficiency: 4,
        },
        {
          name: 'C++',
          description:
            'I build high-performance applications, work close to memory and develop system-level software with efficient resource use.',
          category: 'backend',
          proficiency: 3,
        },
        {
          name: 'Cloudinary',
          description:
            'I optimise image and video delivery with responsive breakpoints, transformations and organised digital asset management.',
          category: 'tools',
          proficiency: 4,
        },
      ],
    },
    stats: {
      eyebrow: 'By the numbers',
      title: 'My Achievements',
      subtitle: 'A few numbers that reflect my journey so far.',
      years: 'Years of Experience',
      projects: 'Projects Completed',
      clients: 'Happy Clients',
      technologies: 'Technologies Used',
    },
    newsletter: {
      eyebrow: 'Stay in the loop',
      title: 'Stay Updated',
      description:
        'Subscribe to my newsletter for the latest updates on my work, new projects and useful industry insights.',
      placeholder: 'Enter your email',
      button: 'Subscribe',
      success: "You're subscribed! Thanks for joining.",
      note: 'No spam — unsubscribe anytime.',
      invalid: 'Please enter a valid email address',
    },
    footer: {
      aboutTitle: 'About',
      aboutDescription:
        'Aweke Adisie is a web and mobile app developer crafting innovative, user-focused digital experiences.',
      navigationTitle: 'Navigation',
      connectTitle: 'Connect',
      contactTitle: 'Contact',
      builtWith: 'Designed & built with Next.js, Tailwind CSS and Framer Motion.',
      copyright: (year) => `© ${year} Aweke Adisie. All rights reserved.`,
    },
    navbar: {
      titles: ['Aweke Adisie', 'Mobile Developer', 'Web Developer'],
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      hireMe: "Let's Talk",
    },
    resume: 'Download Resume',
    language: 'Language',
    switchTo: (lang) => `Switch to ${lang === 'am' ? 'Amharic' : 'English'}`,
  },
  am: {
    home: {
      title: 'ወደ ፖርትፎሊዮዬ እንኳን በደህና መጡ',
      description:
        'አወቀ አድሴ ነኝ፣ ዘመናዊ ሀሳቦችን ወደ ፈጣን እና ውብ ዲጂታል ምርቶች የምቀይር አስተዋይ የድር እና የሞባይል መተግበሪያ ገንቢ።',
      cta: 'ሥራዬን ያስሱ',
      greeting: 'ሰላም፣ እኔ',
      roles: ['የድር ገንቢ', 'የሞባይል መተግበሪያ ገንቢ', 'ችግር ፈቺ'],
      available: 'ለነጻ ሥራዎች ዝግጁ ነኝ',
      viewWork: 'ሥራዬን ይመልከቱ',
      downloadCv: 'ሪዞሜ ያውርዱ',
      scroll: 'ለማሰስ ወደታች ይሸብልሉ',
    },
    about: {
      eyebrow: 'እኔ ማን ነኝ',
      title: 'ስለ እኔ',
      description: 'ስለ ጉዞዬ፣ ስለሚያነሳሳኝ ነገር እና ሀሳብዎን ወደ እውነት እንዴት ልቀይለው እንደምችል አጭር እይታ።',
      longDescription:
        'እኔ አወቀ አድሴ ነኝ፣ ከዎልዲያ ዩኒቨርሲቲ የኮምፒውተር ሳይንስ ተመራቂ። ፈጠራን የድር እና የሞባይል መተግበሪያዎችን የመገንባት ፍላጎት ይይዘኛል። በNext.js፣ React Native፣ Java እና በሌሎች ዘመናዊ ቴክኖሎጂዎች ብቃት እንደ የሲኒማ ቲኬት መተግበሪያ እና የኦንላይን ኮርስ መድረክ ያሉ ለተጠቃሚ የተመቻቹ መፍትሄዎችን ገንብቻለሁ። ሥራዬ በእውነተኛ የዓለም ችግሮች ላይ መፍትሄ የሚሰጡ ቀላል እና ሊሰፉ የሚችሉ መተግበሪያዎችን መፍጠር ላይ ያተኩራል።',
      role: 'የድር እና የሞባይል መተግበሪያ ገንቢ',
      factsTitle: 'አጭር መረጃ',
      facts: [
        { label: 'የሚኖርበት', value: 'አዲስ አበባ፣ ኢትዮጵያ' },
        { label: 'ትምህርት', value: 'በዎልዲያ ዩኒቨርሲቲ የኮምፒውተር ሳይንስ ተመራቂ' },
        { label: 'ትኩረት', value: 'ድር · ሞባይል መተግበሪያዎች' },
        { label: 'ሁኔታ', value: 'ለአዲስ እድሎች ክፍት' },
      ],
      servicesTitle: 'የማደርጋቸው ነገሮች',
      services: [
        {
          title: 'ድር ልማት',
          description: 'በNext.js፣ React፣ TypeScript እና Tailwind CSS የተሰሩ ፈጣን፣ ሊሰፉ የሚችሉ እና ሙሉ ምላሽ የሚሰጡ ድር መተግበሪያዎች።',
        },
        {
          title: 'ሞባይል ልማት',
          description: 'በReact Native እና Expo የተሰሩ ለiOS እና ለAndroid አገር በቀር መተግበሪያዎች።',
        },
      ],
    },
    projects: {
      eyebrow: 'የተመረጡ ሥራዎች',
      title: 'ፕሮጀክቶቼ',
      description: 'የነደፍኳቸው እና የገነባኋቸው እውነተኛ ምርቶች — ዝርዝሮቹን ይመልከቱ እና ቀጥታ ማሳያዎቹን ይሞክሩ።',
      technologies: 'ቴክኖሎጂዎች፡',
      techLabel: 'የተጠቀምኩባቸው ቴክኖሎጂዎች',
      code: 'ኮድ',
      liveDemo: 'ቀጥታ ማሳያ',
      details: 'ዝርዝር',
      comingSoon: 'በቅርቡ',
      close: 'ዝጋ',
      sourceNote: 'የምንጭ ኮድ በጥያቄ ይገኛል',
      filters: { all: 'ሁሉም ፕሮጀክቶች', web: 'የድር መተግበሪያዎች', mobile: 'የሞባይል መተግበሪያዎች' },
      typeWeb: 'የድር መተግበሪያ',
      typeMobile: 'የሞባይል መተግበሪያ',
      list: [
        {
          title: 'የምግብ ቤት አስተዳደር መተግበሪያ',
          description:
            'በQR ኮድ ትዕዛዝ፣ በእውነተኛ ጊዜ ሜኑ ዝመናዎች እና የጠረጴዛ አስተዳደር ያለው ተባባሪ ሬስቶራንት አስተዳደር መተግበሪያ። በNext.js እና Firebase ተገንብቶ ተግባራዊ፣ ሊሰፋ የሚችል እና ደህንነቱ የተጠበቀ አገልግሎት ይሰጣል።',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
        },
        {
          title: 'የኦንላይን ኮርስ ሽያጭ ድር ጣቢያ',
          description:
            'ተማሪዎች ኮርሶችን መፈለግ፣ መመዝገብ እና በኦንላይን መግዛት የሚችሉበት የኦንላይን ስልጠና ማዕከል እና የኮርስ ሽያጭ መድረክ። በNext.js እና Firebase ተገንብቶ ፈጣን እና ለስላሳ የግዢ ተሞክሮ ይሰጣል።',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary'],
        },
        {
          title: 'የሲኒማ ቲኬት ሲስተም',
          description:
            'የፊልም ዝርዝሮች፣ መቀመጫ ምርጫ፣ በእውነተኛ ጊዜ ቦታ ማስያዝ እና ደህንነቱ የተጠበቀ ክፍያ ያለው ሙሉ ባህሪ ያለው ቲኬት መድረክ። ሙሉ ምላሽ የሚሰጥ ዩአይ እና ቀረጻዎችን እና ሽያጮችን ለማስተዳደር የአስተዳዳሪ ዳሽቦርድ ያካትታል።',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
        },
        {
          title: 'የጂም አስተዳደር ሲስተም',
          description:
            'በጨለማ/ብርሃን ሞድ፣ ለሰውነት እንቅስቃሴ አኒሜሽኖች፣ የአባልነት እቅዶች፣ የChapa ክፍያ እና ለፍለጋ ተስማሚ የሆነ አወቃቀር ያለው ተግባራዊ የጂም ድር ጣቢያ።',
          technologies: ['Tailwind CSS', 'Next.js', 'Firebase', 'Cloudinary', 'Chapa API'],
        },
        {
          title: 'የEthioCinema ሞባይል መተግበሪያ',
          description:
            'ለiOS እና Android የተሰራ የReact Native ፊልም ቲኬት መተግበሪያ፤ የፊልም ዝርዝሮች፣ መቀመጫ ምርጫ፣ ደህንነቱ የተጠበቀ ክፍያ እና ለስላሳ ምላሽ ሰጪ ዩአይ ያለው።',
          technologies: ['React Native', 'Expo', 'Firebase', 'Framer Motion'],
        },
      ],
    },
    contact: {
      eyebrow: 'እውቂያ',
      title: 'እኔን ያግኙ',
      description: 'ፕሮጀክት በአእምሮዎ አለ? ወይም ሰላም ለመለዋወጥ ይፈልጋሉ? እንነጋገር — አብዛኛውን ጊዜ በ24 ሰዓት ውስጥ እመልሳለሁ።',
      infoTitle: 'የእውቂያ መረጃ',
      available: 'ለአዲስ ፕሮጀክቶች በአሁኑ ጊዜ ዝግጁ ነኝ',
      emailLabel: 'ኢሜይል',
      phoneLabel: 'ስልክ',
      locationLabel: 'አካባቢ',
      locationValue: 'አዲስ አበባ፣ ኢትዮጵያ',
      description2: 'አዲስ እድሎችን፣ ፈጠራዊ ፕሮጀክቶችን ወይም ትብብሮችን ለመወያየት ዝግጁ ነኝ። ለእርስዎ የሚስማማውን መንገድ ይምረጡ።',
      connect: 'ከእኔ ጋር ይገናኙ',
      linkedin: 'LinkedIn',
      telegram: 'Telegram',
      formTitle: 'መልእክት ይላኩልኝ',
      nameLabel: 'ስምዎ',
      emailInputLabel: 'ኢሜይልዎ',
      companyLabel: 'ድርጅት ስም',
      messageLabel: 'መልእክትዎ',
      sendButton: 'መልእክት ላክ',
      sending: 'በመላክ ላይ...',
      successMessage: 'መልእክት በተሳካ ሁኔታ ተልኳል! በቅርቡ እመልሳለሁ።',
      errorMessage: 'መልእክት ለመላክ አልተሳካም። እባክዎ እንደገና ይሞክሩ ወይም በቀጥታ ኢሜይል ይላኩኝ።',
      validationName: 'እባክዎ ስምዎን ያስገቡ',
      validationEmail: 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ',
      validationMessage: 'እባክዎ መልእክትዎን ያስገቡ',
      validationLength: 'መልእክት ከ{0} ቁምፊዎች መብለጥ አይችልም',
    },
    skills: {
      eyebrow: 'የመሳሪያ ሳጥን',
      title: 'ችሎታዎቼ',
      description: 'ተፅዕኖ ፈጣሪ ምርቶችን ለመንደፍ፣ ለመገንባት እና ለማስረከብ በየቀኑ የምጠቀምባቸው ቴክኖሎጂዎች እና መሳሪያዎች።',
      clickHint: 'እንዴት እንደምጠቀምበት ለማየት የትኛውንም ክህሎት ይጫኑ',
      all: 'ሁሉም',
      categories: {
        frontend: 'የፊት ክፍል ልማት',
        backend: 'የጀርባ ክፍል ልማት',
        mobile: 'ሞባይል ልማት',
        database: 'ዳታቤዝ እና ማከማቻ',
        tools: 'መሳሪያዎች እና አገልግሎቶች',
      },
      proficiency: 'ብቃት',
      levels: {
        1: 'ጀማሪ',
        2: 'መሰረታዊ',
        3: 'መካከለኛ',
        4: 'ከፍተኛ',
        5: 'ባለሙያ',
      },
      close: 'ዝጋ',
      list: [
        {
          name: 'React',
          description: 'እንደገና ጥቅም ላይ የሚውሉ ክፍሎችን፣ ለስቴት አስተዳደር hooks እና ለእውነተኛ ጊዜ ዳታ የAPI ውህደቶችን በመጠቀም ተለዋዋጭ ዌብ መተግበሪያዎችን እገነባለሁ።',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'React Native',
          description: 'በExpo፣ በnative modules እና በሁለቱም iOS እና Android ላይ በተመጣጣኝ መልኩ የሚሰሩ ምላሽ ሰጪ ዩአይዎችን በመጠቀም አገር በቀር የሞባይል መተግበሪያዎችን እሰራለሁ።',
          category: 'mobile',
          proficiency: 4,
        },
        {
          name: 'Next.js',
          description: 'ለጥሩ SEO SSR እና SSGን፣ ለሙሉ ስታክ ባህሪያት API routesን እና ለፈጣን፣ ሊሰፉ የሚችሉ መተግበሪያዎች App Routerን እጠቀማለሁ።',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'TypeScript',
          description: 'በፕሮጀክቶች ሁሉ የአይነት ደህንነትን እጨምራለሁ፣ ውስብስብ ዳታን በinterface እመድባለሁ እና ትልቅ ኮድ ቤዝን ለመንከባከብ ቀላል አደርጋለሁ።',
          category: 'frontend',
          proficiency: 4,
        },
        {
          name: 'Tailwind CSS',
          description: 'ምላሽ ሰጪ ዲዛይኖችን በፍጥነት እናደርጋለሁ፣ ተመሳሳይ የዲዛይን ሲስተሞችን እገነባለሁ እና ለጨለማ ሞድ የተዘጋጁ ውብ በይነገጾችን አቀርባለሁ።',
          category: 'frontend',
          proficiency: 5,
        },
        {
          name: 'PostgreSQL',
          description: 'የተደራጁ የኮምፒውተር ዳታቤዞችን አነድፋለሁ፣ ቀልጣፋ የSQL ጥያቄዎችን እጽፋለሁ፣ ኢንዴክሶችን አስተካክላለሁ እና ለሙሉ ስታክ መተግበሪያዎች አስተማማኝ ዳታ አስተዳድራለሁ።',
          category: 'database',
          proficiency: 4,
        },
        {
          name: 'MongoDB',
          description: 'ተለዋዋጭ የሰነድ ዳታ አቀራረብን አዘጋጃለሁ፣ የaggregation pipelines እገነባለሁ እና NoSQL ማከማቻን ከዘመናዊ የድር መተግበሪያዎች ጋር አዋህዳለሁ።',
          category: 'database',
          proficiency: 4,
        },
        {
          name: 'Node.js',
          description: 'በExpress RESTful APIዎችን እፈጥራለሁ፣ በSocket.io የእውነተኛ ጊዜ ባህሪያትን እጨምራለሁ እና ሊሰፉ የሚችሉ የሰርቨር አገልግሎቶችን እገነባለሁ።',
          category: 'backend',
          proficiency: 4,
        },
        {
          name: 'Firebase',
          description: 'ማረጋገጥን፣ በእውነተኛ ጊዜ Firestore ዳታቤዞችን፣ የፋይል ማከማቻን፣ ሆስቲንግን እና serverless cloud functionsን እተግብራለሁ።',
          category: 'backend',
          proficiency: 4,
        },
        {
          name: 'Java',
          description: 'በነገር-ተኮር ዲዛይን እና Spring Boot በመጠቀም ጠንካራ የኢንተርፕራይዝ እና የAndroid መተግበሪያዎችን እሰራለሁ።',
          category: 'mobile',
          proficiency: 4,
        },
        {
          name: 'C++',
          description: 'ከፍተኛ አፈጻጸም ያላቸውን መተግበሪያዎችን እገነባለሁ፣ ከማህደረ ትውስታ አጠገብ እሰራለሁ እና ቀልጣፋ የሀብት አጠቃቀም ያለው የስርዓት ደረጃ ሶፍትዌር እለማለሁ።',
          category: 'backend',
          proficiency: 3,
        },
        {
          name: 'Cloudinary',
          description: 'ምስሎችን እና ቪዲዮዎችን በምላሽ ሰጪ breakpoints፣ በለውጦች እና በተደራጀ ዲጂታል ንብረት አስተዳደር በማመቻቸት አቀርባለሁ።',
          category: 'tools',
          proficiency: 4,
        },
      ],
    },
    stats: {
      eyebrow: 'በቁጥር',
      title: 'ውጤቶቼ',
      subtitle: 'እስካሁን ያለውን ጉዞዬን የሚያንጸባርቁ ጥቂት ቁጥሮች።',
      years: 'የሥራ ልምድ ዓመታት',
      projects: 'የተጠናቀቁ ፕሮጀክቶች',
      clients: 'ደስተኞች ደንበኞች',
      technologies: 'የተጠቀምኩባቸው ቴክኖሎጂዎች',
    },
    newsletter: {
      eyebrow: 'ተከታታይ ይሁኑ',
      title: 'የቅርብ ዜና ይቀበሉ',
      description: 'ስለ ሥራዬ፣ ስለ አዲስ ፕሮጀክቶቼ እና ጠቃሚ የኢንዱስትሪ ግንዛቤዎች የቅርብ ጊዜ ዝመናዎችን ለመቀበል ይመዝገቡ።',
      placeholder: 'ኢሜልዎን ያስገቡ',
      button: 'ይመዝገቡ',
      success: 'ተመዝግበዋል! ስለተቀላቀሉ እናመሰግናለን።',
      note: 'አላስፈላጊ መልእክት አይላክም — በፈለጉት ጊዜ መውጣት ይችላሉ።',
      invalid: 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ',
    },
    footer: {
      aboutTitle: 'ስለ',
      aboutDescription: 'አወቀ አድሴ ፈጠራዊ እና ለተጠቃሚ የተመቻቹ ዲጂታል ተሞክሮዎችን የሚገነባ የድር እና የሞባይል መተግበሪያ ገንቢ ነው።',
      navigationTitle: 'አሰሳ',
      connectTitle: 'ተገናኝ',
      contactTitle: 'እውቂያ',
      builtWith: 'በNext.js፣ Tailwind CSS እና Framer Motion የተነደፈ እና የተሰራ።',
      copyright: (year) => `© ${year} አወቀ አድሴ. ሁሉም መብቶች የተጠበቁ ናቸው።`,
    },
    navbar: {
      titles: ['አወቀ አድሴ', 'ሞባይል ገንቢ', 'ድር ገንቢ'],
      home: 'መነሻ',
      about: 'ስለ እኔ',
      projects: 'ፕሮጀክቶች',
      skills: 'ችሎታዎች',
      contact: 'እውቂያ',
      hireMe: 'እንነጋገር',
    },
    resume: 'ሪዞሜ ያውርዱ',
    language: 'ቋንቋ',
    switchTo: (lang) => `ወደ ${lang === 'en' ? 'English' : 'አማርኛ'} ይቀይሩ`,
  },
};

const defaultTranslation = translations.en;

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('en');
  const [currentTranslation, setCurrentTranslation] = useState<Translation>(defaultTranslation);

  useEffect(() => {
    const saved = localStorage.getItem('preferredLanguage');
    if (saved && translations[saved]) {
      setLanguage(saved);
      setCurrentTranslation(translations[saved]);
      document.documentElement.lang = saved;
    }
  }, []);

  const setLanguageAndPersist = (lang: string) => {
    const next = translations[lang] ? lang : 'en';
    setLanguage(next);
    setCurrentTranslation(translations[next] || defaultTranslation);
    document.documentElement.lang = next;
    try {
      localStorage.setItem('preferredLanguage', next);
    } catch {}
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage: setLanguageAndPersist,
        t: currentTranslation,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
