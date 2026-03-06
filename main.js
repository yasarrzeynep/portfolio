/* ═══════════════════════════════════════════════════
   ZYASAR PORTFOLIO — MAIN.JS
   Cursor / Scroll / Nav / Animations / i18n
═══════════════════════════════════════════════════ */

// ── i18n TRANSLATIONS ─────────────────────────────
const translations = {
  en: {
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.experience": "Experience",
    "nav.blog": "Blog",
    "nav.contact": "Contact",
    "hero.tag": "Systems Engineer & Developer",
    "hero.bio": "Network infrastructure, server systems & software development — turning technology into measurable impact.",
    "hero.cta1": "View Experience",
    "hero.cta2": "Get in Touch",
    "hero.stat1": "Revenue Growth",
    "hero.stat2": "System Uptime",
    "hero.stat3": "English Level",
    "hero.scroll": "Scroll",
    "about.label": "// 01 — About",
    "about.title": "Passionate about\nsystems architecture",
    "about.p1": "I hold a strong academic foundation in network infrastructure, server systems, and software development. My expertise spans Unix system administration, cybersecurity, and advanced programming in Python, C, C++, and C#.",
    "about.p2": "I use these competencies to ensure IT systems run continuously, securely, and at maximum performance. I approach system architectures holistically — technology isn't just a profession for me, it's a passion.",
    "about.hobby1": "3D Printing & Mini Robots",
    "about.hobby2": "Microcontroller Programming",
    "about.hobby3": "Reading & Writing",
    "about.hobby4": "Music",
    "skills.label": "// 02 — Skills",
    "skills.title": "Technical\nExpertise",
    "skills.s1.title": "Software & Development",
    "skills.s1.li2": "OOP & Advanced Algorithms",
    "skills.s1.li3": "Data Structures",
    "skills.s1.li4": "Relational Database Programming",
    "skills.s1.li5": "Web & Mobile App Development",
    "skills.s1.li6": "UX Design",
    "skills.s2.title": "System & Network",
    "skills.s2.li1": "Unix / Linux Administration",
    "skills.s2.li2": "Windows Server Architecture",
    "skills.s2.li3": "Routing & Switching",
    "skills.s2.li4": "LAN / WAN Configuration",
    "skills.s2.li6": "Disaster Recovery",
    "skills.s3.title": "Security & Infrastructure",
    "skills.s3.li1": "Cybersecurity Fundamentals",
    "skills.s3.li2": "Network & Info Security Policies",
    "skills.s3.li3": "Data Protection",
    "skills.s3.li4": "High Availability Systems",
    "skills.s3.li5": "Real-time Backup Solutions",
    "skills.s3.li6": "Performance Optimization",
    "skills.s4.title": "Web & Digital Strategy",
    "skills.s4.li1": "Full-stack Web Development",
    "skills.s4.li2": "Server Infrastructure Management",
    "skills.s4.li3": "Performance Optimization",
    "skills.s4.li4": "B2B Digital Content Strategy",
    "skills.s4.li5": "LinkedIn & Social Strategy",
    "skills.lang.turkish": "Turkish",
    "skills.lang.native": "Native",
    "exp.label": "// 03 — Experience",
    "exp.title": "Work\nHistory",
    "exp.tedi.role": "IT Systems Engineer",
    "exp.tedi.badge": "Systems",
    "exp.tedi.li1": "Implemented real-time data backups and disaster recovery scenarios ensuring 24/7 uptime of critical systems to high-availability standards.",
    "exp.aces.role": "Web & Infrastructure Manager",
    "exp.aces.badge": "Web + Infra",
    "exp.aces.li1": "Led full management of the company website's UI, performance, and infrastructure; simultaneously crafted LinkedIn and global B2B digital content strategies.",
    "exp.aces.li2": "Managed end-to-end web projects including user-friendly design, server infrastructure optimization, and uptime — driving a 40% increase in stable company revenue.",
    "exp.freelance.company": "Freelance & Projects",
    "exp.freelance.role": "Full-Stack Developer & System Architect",
    "exp.freelance.badge": "Projects",
    "exp.freelance.li1": "Designed and built user-centric web platforms with integrated server-side architecture and performance tuning.",
    "exp.freelance.li2": "Developed robotic mechanisms and microcontroller software as personal R&D projects.",
    "blog.label": "// 04 — Blog",
    "blog.title": "Latest\nWritings",
    "blog.all": "View All →",
    "blogpost.1.cat": "Cybersecurity",
    "blogpost.1.title": "Zero-Trust Architecture: Why Perimeter Security Is Dead",
    "blogpost.1.excerpt": "Modern networks can't rely on castle-and-moat thinking. Here's how zero-trust changes everything about how we protect systems.",
    "blogpost.1.date": "Jan 2025",
    "blogpost.2.cat": "Linux",
    "blogpost.2.title": "Automating Disaster Recovery with Bash & rsync",
    "blogpost.2.excerpt": "A practical walkthrough of setting up automated backup pipelines that actually work when you need them most.",
    "blogpost.2.date": "Dec 2024",
    "blogpost.3.cat": "Web Performance",
    "blogpost.3.title": "How I Drove a 40% Revenue Increase Through Technical SEO",
    "blogpost.3.excerpt": "The intersection of server performance, Core Web Vitals, and business outcomes — a real case study.",
    "blogpost.3.date": "Nov 2024",
    "contact.label": "// 05 — Contact",
    "contact.title": "Let's build\nsomething great.",
    "contact.desc": "Open to new opportunities, collaborations, and interesting conversations about systems, code, and infrastructure.",
    "contact.name": "Name",
    "contact.nameph": "Your name",
    "contact.msg": "Message",
    "contact.msgph": "What's on your mind?",
    "contact.send": "Send Message",
    "footer.copy": "© 2025 Zeynep Yaşar. All rights reserved.",
    "footer.made": "Designed & built by zyasar"
  },

  tr: {
    "nav.about": "Hakkımda",
    "nav.skills": "Beceriler",
    "nav.experience": "Deneyim",
    "nav.blog": "Blog",
    "nav.contact": "İletişim",
    "hero.tag": "Sistem Mühendisi & Geliştirici",
    "hero.bio": "Ağ altyapısı, sunucu sistemleri ve yazılım geliştirme — teknolojiyi ölçülebilir etkiye dönüştürüyorum.",
    "hero.cta1": "Deneyimi İncele",
    "hero.cta2": "İletişime Geç",
    "hero.stat1": "Gelir Artışı",
    "hero.stat2": "Sistem Çalışma Süresi",
    "hero.stat3": "İngilizce Seviyesi",
    "hero.scroll": "Kaydır",
    "about.label": "// 01 — Hakkımda",
    "about.title": "Sistem mimarisine\ntutkuyla yaklaşıyorum",
    "about.p1": "Ağ altyapıları, sunucu sistemleri ve yazılım geliştirme alanlarında güçlü bir akademik altyapıya sahibim. Unix sistem yönetimi, siber güvenlik ve Python, C, C++, C# dillerinde ileri düzey programlama yetkinliklerime sahibim.",
    "about.p2": "Bu yetkinlikleri BT sistemlerinin kesintisiz, güvenli ve maksimum performansta çalışmasını sağlamak için kullanıyorum. Sistem mimarilerine bütüncül yaklaşabilen, analitik ve çözüm odaklı bir profesyonelim.",
    "about.hobby1": "3D Baskı & Mini Robot Tasarımı",
    "about.hobby2": "Mikrodenetleyici Programlama",
    "about.hobby3": "Okuma & Yazma",
    "about.hobby4": "Müzik",
    "skills.label": "// 02 — Beceriler",
    "skills.title": "Teknik\nYetkinlikler",
    "skills.s1.title": "Yazılım & Geliştirme",
    "skills.s1.li2": "Nesne Tabanlı Programlama & Algoritmalar",
    "skills.s1.li3": "İleri Veri Yapıları",
    "skills.s1.li4": "İlişkisel Veritabanı Programlama",
    "skills.s1.li5": "Web & Mobil Uygulama Geliştirme",
    "skills.s1.li6": "Kullanıcı Deneyimi (UX) Tasarımı",
    "skills.s2.title": "Sistem & Ağ Altyapısı",
    "skills.s2.li1": "Unix / Linux Sistem Yönetimi",
    "skills.s2.li2": "Windows Server Mimarisi",
    "skills.s2.li3": "Yönlendirme & Anahtarlama",
    "skills.s2.li4": "LAN / WAN Yapılandırması",
    "skills.s2.li6": "Felaket Kurtarma Planlaması",
    "skills.s3.title": "Güvenlik & Altyapı",
    "skills.s3.li1": "Siber Güvenlik Temelleri",
    "skills.s3.li2": "Ağ & Bilgi Güvenliği Politikaları",
    "skills.s3.li3": "Veri Koruma",
    "skills.s3.li4": "Yüksek Erişilebilirlik Sistemleri",
    "skills.s3.li5": "Gerçek Zamanlı Yedekleme Çözümleri",
    "skills.s3.li6": "Performans Optimizasyonu",
    "skills.s4.title": "Web & Dijital Strateji",
    "skills.s4.li1": "Tam Kapsamlı Web Geliştirme",
    "skills.s4.li2": "Sunucu Altyapı Yönetimi",
    "skills.s4.li3": "Performans Optimizasyonu",
    "skills.s4.li4": "B2B Dijital İçerik Stratejisi",
    "skills.s4.li5": "LinkedIn & Sosyal Medya Stratejisi",
    "skills.lang.turkish": "Türkçe",
    "skills.lang.native": "Ana Dil",
    "exp.label": "// 03 — Deneyim",
    "exp.title": "Çalışma\nGeçmişim",
    "exp.tedi.role": "BT Sistem Mühendisi",
    "exp.tedi.badge": "Sistemler",
    "exp.tedi.li1": "Yüksek erişilebilirlik standartları doğrultusunda anlık veri yedeklemeleri ve felaket kurtarma senaryoları oluşturarak kritik sistemlerin 7/24 ayakta kalmasını sağladım.",
    "exp.aces.role": "Web & Altyapı Yöneticisi",
    "exp.aces.badge": "Web + Altyapı",
    "exp.aces.li1": "Şirketin web sitesinin arayüz, performans ve altyapı yönetimini üstlendim; eş zamanlı olarak küresel B2B bağlantıları için LinkedIn ve dijital içerik stratejilerini kurguladım.",
    "exp.aces.li2": "Web projelerini uçtan uca yöneterek kullanıcı dostu tasarım, sunucu altyapı optimizasyonu ve kesintisiz çalışma sağladım — şirketin stabil gelirinde %40 artış elde ettim.",
    "exp.freelance.company": "Serbest & Projeler",
    "exp.freelance.role": "Tam Kapsamlı Geliştirici & Sistem Mimarı",
    "exp.freelance.badge": "Projeler",
    "exp.freelance.li1": "Entegre sunucu tarafı mimarisi ve performans ayarlamasıyla kullanıcı odaklı web platformları tasarladım ve geliştirdim.",
    "exp.freelance.li2": "Kişisel Ar-Ge projeleri kapsamında robotik mekanizmalar ve mikrodenetleyici yazılımları geliştirdim.",
    "blog.label": "// 04 — Blog",
    "blog.title": "Son\nYazılar",
    "blog.all": "Tümünü Gör →",
    "blogpost.1.cat": "Siber Güvenlik",
    "blogpost.1.title": "Zero-Trust Mimarisi: Çevre Güvenliği Neden Öldü",
    "blogpost.1.excerpt": "Modern ağlar kale-hendek düşünce yapısına güvenemez. Zero-trust sistemleri nasıl köklü biçimde değiştiriyor.",
    "blogpost.1.date": "Oca 2025",
    "blogpost.2.cat": "Linux",
    "blogpost.2.title": "Bash & rsync ile Felaket Kurtarmanın Otomatikleştirilmesi",
    "blogpost.2.excerpt": "En çok ihtiyaç duyduğunuzda gerçekten çalışan otomatik yedekleme hatlarının kurulumuna pratik bir rehber.",
    "blogpost.2.date": "Ara 2024",
    "blogpost.3.cat": "Web Performansı",
    "blogpost.3.title": "Teknik SEO ile %40 Gelir Artışını Nasıl Sağladım",
    "blogpost.3.excerpt": "Sunucu performansı, Core Web Vitals ve iş sonuçlarının kesişimi — gerçek bir vaka çalışması.",
    "blogpost.3.date": "Kas 2024",
    "contact.label": "// 05 — İletişim",
    "contact.title": "Birlikte harika\nbir şey inşa edelim.",
    "contact.desc": "Yeni fırsatlara, iş birliklerine ve sistemler, kod ve altyapı hakkındaki ilgi çekici konuşmalara açığım.",
    "contact.name": "Ad Soyad",
    "contact.nameph": "Adınız",
    "contact.msg": "Mesaj",
    "contact.msgph": "Ne düşünüyorsunuz?",
    "contact.send": "Mesaj Gönder",
    "footer.copy": "© 2025 Zeynep Yaşar. Tüm hakları saklıdır.",
    "footer.made": "Tasarım & Geliştirme: zyasar"
  },

  de: {
    "nav.about": "Über mich",
    "nav.skills": "Fähigkeiten",
    "nav.experience": "Erfahrung",
    "nav.blog": "Blog",
    "nav.contact": "Kontakt",
    "hero.tag": "Systemingenieurin & Entwicklerin",
    "hero.bio": "Netzwerkinfrastruktur, Serversysteme und Softwareentwicklung — Technologie in messbaren Mehrwert verwandeln.",
    "hero.cta1": "Erfahrung ansehen",
    "hero.cta2": "Kontakt aufnehmen",
    "hero.stat1": "Umsatzwachstum",
    "hero.stat2": "Systemverfügbarkeit",
    "hero.stat3": "Englischniveau",
    "hero.scroll": "Scrollen",
    "about.label": "// 01 — Über mich",
    "about.title": "Leidenschaft für\nSystemarchitektur",
    "about.p1": "Ich verfüge über eine fundierte akademische Basis in Netzwerkinfrastruktur, Serversystemen und Softwareentwicklung. Meine Expertise umfasst Unix-Systemadministration, Cybersicherheit sowie fortgeschrittene Programmierung in Python, C, C++ und C#.",
    "about.p2": "Diese Kompetenzen setze ich ein, um IT-Systeme kontinuierlich, sicher und mit maximaler Leistung zu betreiben. Ich bin eine analytische, lösungsorientierte Fachfrau mit ganzheitlichem Blick auf Systemarchitekturen.",
    "about.hobby1": "3D-Druck & Mini-Roboter",
    "about.hobby2": "Mikrocontroller-Programmierung",
    "about.hobby3": "Lesen & Schreiben",
    "about.hobby4": "Musik",
    "skills.label": "// 02 — Fähigkeiten",
    "skills.title": "Technische\nKompetenzen",
    "skills.s1.title": "Software & Entwicklung",
    "skills.s1.li2": "OOP & Fortgeschrittene Algorithmen",
    "skills.s1.li3": "Datenstrukturen",
    "skills.s1.li4": "Relationale Datenbankprogrammierung",
    "skills.s1.li5": "Web- & Mobile-App-Entwicklung",
    "skills.s1.li6": "UX-Design",
    "skills.s2.title": "System & Netzwerk",
    "skills.s2.li1": "Unix / Linux Administration",
    "skills.s2.li2": "Windows Server Architektur",
    "skills.s2.li3": "Routing & Switching",
    "skills.s2.li4": "LAN / WAN Konfiguration",
    "skills.s2.li6": "Disaster Recovery",
    "skills.s3.title": "Sicherheit & Infrastruktur",
    "skills.s3.li1": "Cybersicherheitsgrundlagen",
    "skills.s3.li2": "Netzwerk- & Informationssicherheit",
    "skills.s3.li3": "Datenschutz",
    "skills.s3.li4": "Hochverfügbarkeitssysteme",
    "skills.s3.li5": "Echtzeit-Backup-Lösungen",
    "skills.s3.li6": "Leistungsoptimierung",
    "skills.s4.title": "Web & Digitalstrategie",
    "skills.s4.li1": "Full-Stack-Webentwicklung",
    "skills.s4.li2": "Server-Infrastrukturmanagement",
    "skills.s4.li3": "Leistungsoptimierung",
    "skills.s4.li4": "B2B Digital-Content-Strategie",
    "skills.s4.li5": "LinkedIn & Social-Media-Strategie",
    "skills.lang.turkish": "Türkisch",
    "skills.lang.native": "Muttersprache",
    "exp.label": "// 03 — Erfahrung",
    "exp.title": "Beruflicher\nWerdegang",
    "exp.tedi.role": "IT-Systemingenieurin",
    "exp.tedi.badge": "Systeme",
    "exp.tedi.li1": "Implementierung von Echtzeit-Datensicherungen und Disaster-Recovery-Szenarien zur Sicherstellung der 24/7-Verfügbarkeit kritischer Systeme nach High-Availability-Standards.",
    "exp.aces.role": "Web- & Infrastrukturmanagerin",
    "exp.aces.badge": "Web + Infra",
    "exp.aces.li1": "Vollständiges Management der Unternehmenswebsite (UI, Performance, Infrastruktur); gleichzeitig Entwicklung von LinkedIn- und globalen B2B-Digitalstrategien.",
    "exp.aces.li2": "End-to-End-Management von Webprojekten mit nutzerfreundlichem Design, Server-Infrastrukturoptimierung und Betriebsstabilität — was zu einer Umsatzsteigerung von 40% führte.",
    "exp.freelance.company": "Freiberuflich & Projekte",
    "exp.freelance.role": "Full-Stack-Entwicklerin & Systemarchitektin",
    "exp.freelance.badge": "Projekte",
    "exp.freelance.li1": "Entwicklung nutzerorientierter Webplattformen mit integrierter serverseitiger Architektur und Performance-Optimierung.",
    "exp.freelance.li2": "Entwicklung von Robotikmechanismen und Mikrocontroller-Software als persönliche F&E-Projekte.",
    "blog.label": "// 04 — Blog",
    "blog.title": "Aktuelle\nBeiträge",
    "blog.all": "Alle ansehen →",
    "blogpost.1.cat": "Cybersicherheit",
    "blogpost.1.title": "Zero-Trust-Architektur: Warum Perimeter-Sicherheit überholt ist",
    "blogpost.1.excerpt": "Moderne Netzwerke können sich nicht auf das Burggraben-Denken verlassen. So verändert Zero-Trust alles.",
    "blogpost.1.date": "Jan 2025",
    "blogpost.2.cat": "Linux",
    "blogpost.2.title": "Disaster Recovery automatisieren mit Bash & rsync",
    "blogpost.2.excerpt": "Eine praktische Anleitung zur Einrichtung automatisierter Backup-Pipelines, die wirklich funktionieren.",
    "blogpost.2.date": "Dez 2024",
    "blogpost.3.cat": "Web-Performance",
    "blogpost.3.title": "Wie ich durch technisches SEO 40% Umsatzwachstum erzielte",
    "blogpost.3.excerpt": "Die Verbindung von Server-Performance, Core Web Vitals und Geschäftsergebnissen — eine echte Fallstudie.",
    "blogpost.3.date": "Nov 2024",
    "contact.label": "// 05 — Kontakt",
    "contact.title": "Lassen Sie uns\netwas Großartiges bauen.",
    "contact.desc": "Offen für neue Möglichkeiten, Kooperationen und interessante Gespräche über Systeme, Code und Infrastruktur.",
    "contact.name": "Name",
    "contact.nameph": "Ihr Name",
    "contact.msg": "Nachricht",
    "contact.msgph": "Was liegt Ihnen auf dem Herzen?",
    "contact.send": "Nachricht senden",
    "footer.copy": "© 2025 Zeynep Yaşar. Alle Rechte vorbehalten.",
    "footer.made": "Gestaltet & entwickelt von zyasar"
  }
};

// ── STATE ──────────────────────────────────────────
let currentLang = localStorage.getItem('lang') || 'en';

// ── i18n ENGINE ────────────────────────────────────
function applyTranslations(lang) {
  const t = translations[lang];
  if (!t) return;
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) {
      // Handle newlines in section titles
      if (el.tagName === 'H2' && t[key].includes('\n')) {
        const parts = t[key].split('\n');
        el.innerHTML = parts[0] + '<br><em>' + parts[1] + '</em>';
      } else {
        el.textContent = t[key];
      }
    }
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key]) el.placeholder = t[key];
  });

  // Update lang buttons
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

// ── CUSTOM CURSOR ──────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');

if (cursor && follower) {
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.querySelectorAll('a, button, .blog-card, .skill-card').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(2.5)';
      follower.style.width = '56px'; follower.style.height = '56px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%,-50%) scale(1)';
      follower.style.width = '32px'; follower.style.height = '32px';
    });
  });
}

// ── NAVBAR SCROLL ──────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU ────────────────────────────────────
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
    const spans = menuToggle.querySelectorAll('span');
    if (mobileMenu.classList.contains('open')) {
      spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
      spans[1].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
      spans[0].style.transform = '';
      spans[1].style.transform = '';
    }
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      mobileMenu.classList.remove('open');
      menuToggle.querySelectorAll('span').forEach(s => s.style.transform = '');
    });
  });
}

// ── SCROLL REVEAL (IntersectionObserver) ──────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.skill-card, .exp-card, .blog-card').forEach(el => {
  revealObserver.observe(el);
});

// ── LANGUAGE BAR ANIMATION ─────────────────────────
const langObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.lang-fill').forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => { fill.style.width = width; }, 100);
      });
      langObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

const langSection = document.querySelector('.lang-section');
if (langSection) langObserver.observe(langSection);

// ── CONTACT FORM ───────────────────────────────────
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const btn = contactForm.querySelector('button[type=submit]');
    const original = btn.textContent;
    btn.textContent = '✓ Sent!';
    btn.style.background = '#28c840';
    btn.style.color = '#fff';
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = '';
      btn.style.color = '';
      contactForm.reset();
    }, 3000);
  });
}

// ── NAV ACTIVE STATE ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.style.color = link.getAttribute('href') === '#' + current ? 'var(--accent)' : '';
  });
});

// ── SMOOTH SCROLL ──────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── INIT ───────────────────────────────────────────
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyTranslations(btn.dataset.lang));
});

applyTranslations(currentLang);

// ── PAGE TRANSITIONS ───────────────────────────────
document.querySelectorAll('a[href]').forEach(link => {
  const href = link.getAttribute('href');
  if (href && !href.startsWith('#') && !href.startsWith('mailto') && !href.startsWith('http')) {
    link.addEventListener('click', e => {
      e.preventDefault();
      document.body.style.opacity = '0';
      document.body.style.transition = 'opacity 0.3s';
      setTimeout(() => { window.location.href = href; }, 300);
    });
  }
});

window.addEventListener('load', () => {
  document.body.style.opacity = '1';
  document.body.style.transition = 'opacity 0.4s';
});
