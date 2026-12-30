const phrases = {
  en: [
    "IT Engineer",
    "Full-Stack Developer",
    "Website & Mobile App Developer",
    "UI/UX Designer",
    "System & Database Analyst",
    "AI-Enhanced Developer",
    "Digital Solutions Expert",
    "Technology Innovator",
  ],
  ar: [
    "مهندس تكنولوجيا المعلومات",
    "مطور تطبيقات متكامل",
    "مطور مواقع وتطبيقات محمولة",
    "مصمم واجهات وتجربة مستخدم",
    "محلل أنظمة وقواعد بيانات",
    "مطور معزّز بالذكاء الاصطناعي",
    "خبير حلول رقمية",
    "مبتكر تقني",
  ],
};

const translations = {
  en: {
    // Hero Section
    greeting: "Hi, I'm Amr Khaled 👋",
    heroTitle: "IT-Engineer",
    heroQuote: "Expanding skills and discovering new ways to innovate",
    downloadCV: "Download CV",

    // About Section
    aboutTitle: "About Me",
    aboutText:
      "I'm Amr, an IT-Engineer with experience building integrated digital solutions - I specialize in analyzing organizational needs and transforming them into intelligent systems that combine modern design, seamless user experience, and high performance - I utilize artificial intelligence tools to improve quality and accelerate development, while adhering strictly to security and efficiency standards.",
    skillsTitle: "Skills & Technologies",

    // Projects Section
    projectsTitle: "My Projects",
    quickMailDesc:
      "A unified communications app that combines instant messaging, voice and video calls, and email into a single, unified interface. Designed to provide a seamless user experience across different platforms.",
    wasataDesc:
      "An integrated real estate platform that facilitates buying, selling, and renting, with electronic contract documentation and specialized real estate consultations (with a control panel for property management).",
    tamkeenDesc:
      "An online platform for a specialized consulting firm that provides integrated solutions in governance, strategic planning, operational process development, and impact measurement for organizations across various sectors.",
    portfolioDesc:
      "An interactive portfolio website with animations and responsive design to showcase work.",
    bookstoreDesc:
      "An e-commerce platform for selling books, including a shopping cart, a login/checkout system, and payment completion.",
    iphoneDesc:
      "An interactive product display interface allows visitors to browse the different colors and specifications of the device.",

    // Contact Section
    contactTitle: "Get In Touch",
    contactText:
      "Let's collaborate! I am always open to discussing exciting projects and new opportunities.",
    atheerDesc: "A Saudi creative studio specializing in designing digital experiences and visual identities with an innovative approach.",
    asalaDesc: "An interactive digital platform that showcases the history and heritage of Saudi Arabia using modern styles and virtual experiences.",
    kemetDesc: "A website for a Saudi art production company specializing in cinematic visual content and project documentation.",
    whiterookDesc: "A platform for a global strategic investment and development company that supports projects and business development.",
    almarjaiyaDesc: "A website for a company specializing in public relations management, events, and digital campaigns.",
    velorahDesc: "A digital studio that designs workspaces and tools focused on productivity and calmness for creators and thinkers.",
    bloomDesc: "An innovative concept for a platform that uses artificial intelligence to generate virtual artistic and botanical structures.",
    prismaDesc: "A community network for filmmakers and visual artists offering workshops and skill development.",
    mindloopDesc: "A platform for meaningful content, integrating AI technologies for search and information summarization.",
    cinematicDesc: "A showcase portfolio for cinematic productions and engaging visual experiences.",
    successDesc: "A website for an agency specialized in providing marketing and digital services to companies.",
    normDesc: "A web application dedicated to managing systems (such as clinics or hospitality) with a bilingual responsive layout.",

    sendMessage: "Send Message",

    // Form Placeholders
    yourName: "Your Name",
    yourEmail: "Your Email",
    yourMessage: "Your Message",

    // Loading Screen
    myProfile: "MY PROFILE",
    designedBy: "Designed by 3mori",

    // Project Links
    liveDemo: "Live Demo",
    viewCode: "View Code",
  },

  ar: {
    // Hero Section
    greeting: "مرحباً، أنا عمرو خالد 👋",
    heroTitle: "مهندس تقنية معلومات",
    heroQuote: "أوسع مهاراتي وأكتشف طرقاً جديدة للابتكار",
    downloadCV: "تحميل السيرة الذاتية",

    // About Section
    aboutTitle: "من أنا",
    aboutText:
      "أنا عمرو، مهندس تقنية معلومات ذو خبرة في بناء الحلول الرقمية المتكاملة - أتخصص في تحليل احتياجات المنظمات وتحويلها إلى أنظمة ذكية تجمع بين التصميم الحديث، تجربة المستخدم السلسة، والأداء العالي - أستخدم أدوات الذكاء الاصطناعي لتحسين الجودة وتسريع التطوير، مع الالتزام الصارم بمعايير الأمان والكفاءة.",
    skillsTitle: "المهارات والتقنيات",

    // Projects Section
    projectsTitle: "مشاريعي",
    quickMailDesc:
      "تطبيق اتصالات موحد يجمع بين المراسلة الفورية، المكالمات الصوتية والمرئية، والبريد الإلكتروني في واجهة واحدة موحدة. مصمم لتوفير تجربة مستخدم سلسة عبر المنصات المختلفة.",
    wasataDesc:
      "منصة عقارية متكاملة تسهل عمليات البيع والشراء والتأجير، مع توثيق العقود إلكترونياً واستشارات عقارية (مع لوحة تحكم لإدارة العقارات).",
    tamkeenDesc:
      "منصة إلكترونية لشركة استشارات متخصصة تقدم حلولاً متكاملة في الحوكمة، التخطيط الاستراتيجي، تطوير العمليات التشغيلية، وقياس الأثر للمنظمات عبر مختلف القطاعات.",
    portfolioDesc: "موقع بورتفوليو تفاعلي به حركات وتصميم متجاوب لعرض الأعمال.",
    bookstoreDesc:
      "منصة تجارة إلكترونية لبيع الكتب، تتضمن عربة تسوق، نظام تسجيل دخول/دفع، وإكمال الدفع.",
    iphoneDesc:
      "واجهة عرض منتج تفاعلية تسمح للزوار بتصفح الألوان والمواصفات المختلفة للجهاز.",
    atheerDesc: "استوديو إبداعي سعودي متخصص في تصميم التجارب الرقمية والهويات البصرية بأسلوب مبتكر.",
    asalaDesc: "منصة رقمية تفاعلية تستعرض تاريخ وتراث المملكة العربية السعودية بأسلوب عصري وتجارب افتراضية.",
    kemetDesc: "موقع لشركة إنتاج فني سعودية متخصصة في صناعة المحتوى المرئي السينمائي وتوثيق المشاريع.",
    whiterookDesc: "منصة لشركة استثمار وتطوير استراتيجي عالمية، تدعم المشاريع وتطوير الأعمال.",
    almarjaiyaDesc: "موقع شركة متخصصة في إدارة العلاقات العامة، الفعاليات، والحملات الرقمية.",
    velorahDesc: "استوديو رقمي يصمم بيئات عمل وأدوات تركز على الإنتاجية والهدوء للمبدعين والمفكرين.",
    bloomDesc: "مفهوم مبتكر لمنصة تستخدم الذكاء الاصطناعي لتوليد هياكل فنية ونباتية افتراضية.",
    prismaDesc: "شبكة مجتمعية لصناع الأفلام والفنانين البصريين تقدم ورش عمل وتطوير مهارات.",
    mindloopDesc: "منصة للمحتوى الهادف ودمج تقنيات الذكاء الاصطناعي في البحث وتلخيص المعلومات.",
    cinematicDesc: "معرض أعمال استعراضي لإنتاجات سينمائية وتجارب بصرية جذابة.",
    successDesc: "موقع لوكالة متخصصة في تقديم الخدمات التسويقية والرقمية للشركات.",
    normDesc: "تطبيق ويب متخصص في إدارة الأنظمة (مثل العيادات أو الضيافة) بواجهة تدعم اللغتين وتصميم متجاوب.",


    // Contact Section
    contactTitle: "تواصل معي",
    contactText:
      "لنتعاون! أنا دائماً متاح لمناقشة المشاريع المثيرة والفرص الجديدة.",
    sendMessage: "إرسال الرسالة",

    // Form Placeholders
    yourName: "اسمك",
    yourEmail: "بريدك الإلكتروني",
    yourMessage: "رسالتك",

    // Loading Screen
    myProfile: "ملفي الشخصي",
    designedBy: "صمم بواسطة عموري",

    // Project Links
    liveDemo: "عرض مباشر",
    viewCode: "عرض الكود",

  },
};

document.addEventListener("DOMContentLoaded", function () {
  // Initialize all features
  initLanguageSystem();
  initLoadingScreen();
  initNavbar();
  initTypingEffect();
  initOrbitAnimations();
  initSmoothScroll();
  initSectionAnimations();
  initBackToTop();
  initDownloadCV();
});

// نظام متعدد اللغات
function initLanguageSystem() {
  const langToggle = document.getElementById("lang-toggle");
  const navbar = document.getElementById("navbar");

  // عزل الشريط عن تأثير RTL
  if (navbar) {
    navbar.setAttribute("dir", "ltr");
  }

  // اكتشاف لغة المتصفح
  const getBrowserLanguage = () => {
    const language = navigator.language || navigator.languages?.[0];
    return language ? language.substring(0, 2) : "en";
  };

  const userLang = getBrowserLanguage() === "ar" ? "ar" : "en";

  // تعيين اللغة الافتراضية
  let currentLang = localStorage.getItem("language") || userLang;
  applyLanguage(currentLang);

  // حدث تبديل اللغة
  if (langToggle) {
    langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "ar" : "en";
      applyLanguage(currentLang);
      localStorage.setItem("language", currentLang);
    });
  }
}

function applyLanguage(lang) {
  const html = document.documentElement;
  const langToggle = document.getElementById("lang-toggle");
  const navbar = document.getElementById("navbar");

  //  تنظيف نص التأثير الحالي
  const typingText = document.getElementById("typing-text");
  if (typingText) {
    typingText.textContent = "";
  }

  // تأكيد عزل الشريط
  if (navbar) {
    navbar.setAttribute("dir", "ltr");
  }

  // تطبيق الاتجاه على body
  html.dir = lang === "ar" ? "rtl" : "ltr";
  html.lang = lang;

  // تحديث نص زر التبديل
  if (langToggle) {
    langToggle.querySelector("span").textContent = lang === "ar" ? "EN" : "AR";
  }

  // تطبيق النصوص
  updateTexts(lang);

  updateTypingEffectOnLanguageChange(lang);
}

function updateTypingEffectOnLanguageChange(lang) {
  const typingText = document.getElementById("typing-text");
  if (typingText) {
    //  إيقاف المؤقت الحالي
    if (window.currentTypingTimer) {
      clearTimeout(window.currentTypingTimer);
    }

    typingText.textContent = "";

    // إعادة التشغيل بفاصل زمني مناسب
    setTimeout(() => {
      initTypingEffect();
    }, 150);
  }
}

function updateTexts(lang) {
  const trans = translations[lang];
  if (!trans) return;

  // تحديث النصوص الأساسية
  const textElements = {
    // Hero Section
    ".greeting": trans.greeting,
    ".hero-quote": trans.heroQuote,
    ".hero-buttons .glow-genz-button": trans.downloadCV,

    // About Section
    "#about .section-title": trans.aboutTitle,
    ".about-text p": trans.aboutText,
    ".skills h3": trans.skillsTitle,

    // Projects Section
    "#projects .section-title": trans.projectsTitle,

    // Contact Section
    "#contact .section-title": trans.contactTitle,
    ".contact-info p": trans.contactText,
    "#contact-form button": trans.sendMessage,

    // Form Placeholders
    'input[name="name"]': trans.yourName,
    'input[name="email"]': trans.yourEmail,
    'textarea[name="message"]': trans.yourMessage,

    // Loading Screen
    "#loading-text": trans.myProfile,
    "#designer-text": trans.designedBy,
  };

  // تطبيق النصوص على العناصر
  Object.keys(textElements).forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) {
      if (element.tagName === "INPUT" || element.tagName === "TEXTAREA") {
        element.placeholder = textElements[selector];
      } else {
        element.textContent = textElements[selector];
      }
    }
  });

  // تحديث أوصاف المشاريع
  const projectDescriptions = [
    { selector: ".project-card:nth-child(1) p", text: trans.quickMailDesc },
    { selector: ".project-card:nth-child(2) p", text: trans.wasataDesc },
    { selector: ".project-card:nth-child(3) p", text: trans.tamkeenDesc },
    { selector: ".project-card:nth-child(4) p", text: trans.portfolioDesc },
    { selector: ".project-card:nth-child(5) p", text: trans.bookstoreDesc },
    { selector: ".project-card:nth-child(6) p", text: trans.iphoneDesc },
    { selector: ".project-card:nth-child(7) p", text: trans.atheerDesc },
    { selector: ".project-card:nth-child(8) p", text: trans.asalaDesc },
    { selector: ".project-card:nth-child(9) p", text: trans.kemetDesc },
    { selector: ".project-card:nth-child(10) p", text: trans.whiterookDesc },
    { selector: ".project-card:nth-child(11) p", text: trans.almarjaiyaDesc },
    { selector: ".project-card:nth-child(12) p", text: trans.velorahDesc },
    { selector: ".project-card:nth-child(13) p", text: trans.bloomDesc },
    { selector: ".project-card:nth-child(14) p", text: trans.prismaDesc },
    { selector: ".project-card:nth-child(15) p", text: trans.mindloopDesc },
    { selector: ".project-card:nth-child(16) p", text: trans.cinematicDesc },
    { selector: ".project-card:nth-child(17) p", text: trans.successDesc },
    { selector: ".project-card:nth-child(18) p", text: trans.normDesc }
  ];


  projectDescriptions.forEach((project) => {
    const element = document.querySelector(project.selector);
    if (element) {
      element.textContent = project.text;
    }
  });

  // تحديث أزرار المشاريع
  document.querySelectorAll(".project-link").forEach((link) => {
    if (link.href.includes("github.com")) {
      link.textContent = trans.viewCode;
    } else {
      link.textContent = trans.liveDemo;
    }
  });
}

// شاشة التحميل
function initLoadingScreen() {
  const loadingText = document.getElementById("loading-text");
  const mainIcon = document.querySelector(".main-icon");
  const subIcons = document.querySelectorAll(".sub-icons i");
  const designerText = document.getElementById("designer-text");
  const loadingScreen = document.getElementById("loading-screen");

  function showElement(element, delay = 0) {
    setTimeout(() => {
      element.classList.remove("hidden");
      element.classList.add("fall");
    }, delay);
  }

  if (loadingScreen) {
    showElement(loadingText, 0);
    showElement(mainIcon, 800);
    subIcons.forEach((icon, idx) => {
      showElement(icon, 1600 + idx * 400);
    });
    showElement(designerText, 2800);

    setTimeout(() => {
      loadingScreen.style.opacity = "0";
      setTimeout(() => (loadingScreen.style.display = "none"), 500);
    }, 4000);
  }
}

// زر العودة للأعلى
function initBackToTop() {
  const backToTop = document.createElement("div");
  backToTop.innerHTML = '<i class="fa-solid fa-chevron-up"></i>';
  backToTop.id = "back-to-top";
  document.body.appendChild(backToTop);

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  backToTop.addEventListener(
    "mouseover",
    () => (backToTop.style.transform = "scale(1.2)")
  );
  backToTop.addEventListener(
    "mouseout",
    () => (backToTop.style.transform = "scale(1)")
  );

  // إظهار/إخفاء زر العودة للأعلى حسب التمرير
  window.addEventListener("scroll", () => {
    if (window.scrollY > 500) {
      backToTop.style.display = "flex";
    } else {
      backToTop.style.display = "none";
    }
  });
}

function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (hamburger) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      if (navMenu) navMenu.classList.toggle("active");
    });
  }

  document.addEventListener("click", (event) => {
    const isClickInsideMenu = navMenu?.contains(event.target);
    const isClickOnHamburger = hamburger?.contains(event.target);

    if (
      navMenu?.classList.contains("active") &&
      !isClickInsideMenu &&
      !isClickOnHamburger
    ) {
      navMenu.classList.remove("active");
      if (hamburger) hamburger.classList.remove("active");
    }
  });

  window.addEventListener("scroll", () => {
    if (navMenu?.classList.contains("active")) {
      navMenu.classList.remove("active");
      if (hamburger) hamburger.classList.remove("active");
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (hamburger) hamburger.classList.remove("active");
      if (navMenu) navMenu.classList.remove("active");
    });
  });

  const sections = document.querySelectorAll("section");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.remove("active"));

          const activeLink = document.querySelector(
            `a[href="#${entry.target.id}"]`
          );
          if (activeLink) {
            activeLink.classList.add("active");
          }
        }
      });
    },
    {
      threshold: 0.3,
      rootMargin: "-100px 0px -100px 0px",
    }
  );

  sections.forEach((section) => observer.observe(section));
}
function initTypingEffect() {
  const typingText = document.getElementById("typing-text");
  if (!typingText) return;

  // 🔴 إيقاف أي تأثير كتابي سابق
  if (window.currentTypingTimer) {
    clearTimeout(window.currentTypingTimer);
  }

  const currentLang = document.documentElement.lang || "en";
  const phrasesList = phrases[currentLang] || phrases.en; // ⬅️ التصحيح هنا

  let currentPhraseIndex = 0;
  let currentCharIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    const currentPhrase = phrasesList[currentPhraseIndex];

    if (isDeleting) {
      typingText.textContent = currentPhrase.substring(0, currentCharIndex - 1);
      currentCharIndex--;
      typingSpeed = 50;
    } else {
      typingText.textContent = currentPhrase.substring(0, currentCharIndex + 1);
      currentCharIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && currentCharIndex === currentPhrase.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && currentCharIndex === 0) {
      isDeleting = false;
      currentPhraseIndex = (currentPhraseIndex + 1) % phrasesList.length;
      typingSpeed = 500;
    }

    window.currentTypingTimer = setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();
}

function initOrbitAnimations() {
  const planets = document.querySelectorAll(".random-orbit");
  if (planets.length === 0) return;
  const sunCore = document.querySelector(".sun-core");

  //  نصف قطر متجاوب حسب حجم الشاشة
  function getResponsiveRadius() {
    const screenWidth = window.innerWidth;

    if (screenWidth <= 480) {
      return 110; // موبايل
    } else if (screenWidth <= 720) {
      return 120; // تابلت عمودي
    } else if (screenWidth <= 920) {
      return 150; // تابلت أفقي
    } else {
      return 180; // سطح مكتب
    }
  }

  const radius = getResponsiveRadius();
  const duration = 25;
  const totalPlanets = planets.length;
  const angleStep = 360 / totalPlanets;

  // التأكد من أن الشمس في المركز الصحيح
  if (sunCore) {
    sunCore.style.position = "absolute";
    sunCore.style.top = "50%";
    sunCore.style.left = "50%";
    sunCore.style.transform = "translate(-50%, -50%)";
  }

  // مسح الأنيميشنات السابقة
  const existingStyles = document.querySelectorAll(
    "style[data-orbit-animations]"
  );
  existingStyles.forEach((style) => style.remove());

  planets.forEach((planet, index) => {
    const angle = index * angleStep;

    //  التمركز الصحيح حول الشمس
    planet.style.position = "absolute";
    planet.style.top = "50%";
    planet.style.left = "50%";
    planet.style.transformOrigin = "center center";

    //  الموضع الأولي لكل كوكب مع نصف القطر المتجاوب
    planet.style.transform = `rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg)`;

    // إنشاء الأنيميشن
    const animationName = `perfectOrbit${index}`;
    const keyframes = `
      @keyframes ${animationName} {
        0% {
          transform: rotate(${angle}deg) translate(${radius}px) rotate(-${angle}deg);
        }
        100% {
          transform: rotate(${angle + 360}deg) translate(${radius}px) rotate(-${
      angle + 360
    }deg);
        }
      }
    `;

    const styleSheet = document.createElement("style");
    styleSheet.textContent = keyframes;
    styleSheet.setAttribute("data-orbit-animations", "true");
    document.head.appendChild(styleSheet);

    // تطبيق الأنيميشن
    planet.style.animation = `${animationName} ${duration}s linear infinite`;

    // تأثيرات Hover
    planet.addEventListener("mouseenter", function () {
      this.style.animationPlayState = "paused";
      this.style.transform = this.style.transform + " scale(1.3)";
    });

    planet.addEventListener("mouseleave", function () {
      this.style.animationPlayState = "running";
      this.style.transform = this.style.transform.replace(" scale(1.3)", "");
    });
  });
}

//  إضافة event listener لإعادة حساب الأحجام عند تغيير حجم النافذة
window.addEventListener("resize", initOrbitAnimations);

function initSmoothScroll() {
  const navLinks = document.querySelectorAll('a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();

      const targetId = this.getAttribute("href").substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        const headerOffset = 80;
        const elementPosition = targetElement.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

function initSectionAnimations() {
  const elements = document.querySelectorAll(
    ".slide-in-left, .slide-in-right, .slide-in-up"
  );

  const elementObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          if (entry.target.classList.contains("slide-in-left")) {
            entry.target.style.transform = "translateX(0)";
          } else if (entry.target.classList.contains("slide-in-right")) {
            entry.target.style.transform = "translateX(0)";
          } else {
            entry.target.style.transform = "translateY(0)";
          }
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -50px 0px",
    }
  );

  elements.forEach((element) => elementObserver.observe(element));

  // Formspree Integration
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      const submitBtn = this.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;

      submitBtn.textContent = "Sending...";
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }, 4000);
    });
  }
}

// زر تحميل السيرة الذاتية
function initDownloadCV() {
  const downloadBtn = document.querySelector(".hero-buttons .glow-genz-button");

  if (downloadBtn) {
    downloadBtn.addEventListener("click", function () {
      const cvUrl = "files/Amr-Khaled-CV.pdf";
      const link = document.createElement("a");
      link.href = cvUrl;
      link.download = "Amr-Khaled-CV.pdf";
      link.target = "_blank";

      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      const originalText = downloadBtn.textContent;
      downloadBtn.textContent = "Downloading...";

      setTimeout(() => {
        downloadBtn.textContent = originalText;
      }, 2000);
    });
  }
}
