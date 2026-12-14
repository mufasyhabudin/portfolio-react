
import { useEffect, useState } from 'react'
import './App.css'

const translations = {
  id: {
    nav: {
      about: 'Tentang',
      skills: 'Keahlian',
      experience: 'Pengalaman',
      organization: 'Organisasi',
      projects: 'Proyek',
      certificates: 'Sertifikat',
      contact: 'Kontak',
      contactButton: 'Hubungi Saya',
    },
    hero: {
      greeting: 'HALO, SAYA',
      role: 'IT Support & Hardware Enthusiast',
      description:
        'Lulusan Teknik Informatika yang tertarik pada bidang IT Support, hardware, dan jaringan komputer. Senang mempelajari teknologi baru dan mengembangkan kemampuan di bidang teknologi informasi.',
      projects: 'Lihat Proyek',
      contact: 'Hubungi Saya',
    },
    about: {
      eyebrow: 'KENALI SAYA',
      title: 'Tentang Saya',
      description1:
        'Saya merupakan lulusan S1 Teknik Informatika dari Universitas Komputer Indonesia (UNIKOM). Memiliki ketertarikan pada bidang IT Support, IT Hardware, dan jaringan komputer. Memiliki pengalaman dalam troubleshooting perangkat komputer, instalasi jaringan, konfigurasi perangkat, serta pengembangan aplikasi berbasis web.',
      description2:
        'Saya senang mempelajari teknologi baru dan terus mengembangkan kemampuan melalui pengalaman kerja maupun proyek.',
      education: 'Pendidikan',
      degree: 'Gelar',
      study: 'S1 Teknik Informatika – UNIKOM',
    },
    skills: {
      eyebrow: 'KEMAMPUAN SAYA',
      title: 'Keahlian Teknis',
      description:
        'Kemampuan teknis yang saya pelajari dan kembangkan melalui pendidikan, pengalaman, serta proyek.',
    },
    experience: {
      eyebrow: 'PERJALANAN SAYA',
      title: 'Pengalaman',
      description:
        'Pengalaman kerja, magang, dan keterlibatan dalam proyek.',
    },
    organization: {
      eyebrow: 'DI LUAR PERKULIAHAN',
      title: 'Pengalaman Organisasi',
      description:
        'Pengalaman berorganisasi, koordinasi, dan kepemimpinan.',
    },
    projects: {
      eyebrow: 'KARYA PILIHAN',
      title: 'Proyek',
      description:
        'Beberapa proyek yang pernah saya kerjakan selama kuliah maupun secara mandiri.',
      link: 'Lihat Proyek',
    },
    certificates: {
      eyebrow: 'PEMBELAJARAN & PENGEMBANGAN',
      title: 'Sertifikat',
      description:
        'Sertifikasi dan pelatihan yang mendukung pengembangan kompetensi.',
    },
    contact: {
      eyebrow: 'HUBUNGI SAYA',
      title: 'Kontak',
      description:
        'Tertarik untuk berdiskusi atau memiliki kesempatan kerja sama? Silakan hubungi saya melalui kontak berikut.',
    },
    footer: {
      copyright: 'Hak cipta dilindungi.',
      top: 'Kembali ke atas ↑',
    },
    skillsGroups: [
      {
        title: 'IT Support',
        skills: [
          'Computer Troubleshooting',
          'Windows Installation',
          'Printer Troubleshooting',
          'Software Installation',
          'Windows Configuration',
          'Printer Sharing',
          'Software Troubleshooting',
        ],
      },
      {
        title: 'Networking',
        skills: [
          'LAN Installation',
          'Fiber Optic',
          'IP Configuration',
          'Network Troubleshooting',
          'TCP/IP',
          'DHCP',
          'DNS',
          'Network Configuration',
        ],
      },
      {
        title: 'Hardware',
        skills: [
          'PC Assembly',
          'Hardware Maintenance',
          'Hardware Troubleshooting',
          'PC Diagnostics',
          'BIOS Configuration',
          'PC Maintenance',
        ],
      },
      {
        title: 'Programming & Database',
        skills: ['HTML', 'CSS', 'PHP', 'Laravel', 'MySQL'],
      },
      {
        title: 'Internet of Things',
        skills: ['ESP32', 'Digital Flowmeter', 'IoT Monitoring'],
      },
    ],
    experiences: [
      {
        company: 'PT Homeco Victoria Makmur Tbk',
        role: 'IT Hardware Intern',
        period: 'November 2026 – Sekarang',
        description:
          'Mendukung kegiatan operasional IT melalui instalasi dan konfigurasi perangkat komputer, pemeliharaan hardware, serta penanganan kendala perangkat dan printer.',
      },
      {
        company: 'PT Pindad (Persero)',
        role: 'Project Internship – Divisi Teknologi Informasi',
        period: 'September – Oktober 2025',
        description:
          'Terlibat dalam pembuatan sistem inventori gudang berbasis web untuk membantu pengelolaan dan pencatatan data barang.',
      },
      {
        company: 'PT Netkrom Solusindo',
        role: 'IT Support / Network Installation Intern',
        period: '2021',
        description:
          'Melakukan instalasi jaringan komputer menggunakan kabel LAN dan fiber optik. Membantu troubleshooting komputer dan konektivitas jaringan. Mendukung kebutuhan teknis perangkat komputer dan jaringan.',
      },
    ],
    organizations: [
      {
        name: 'Karang Taruna RW 01 Cintaasih',
        role: 'Ketua Umum',
        period: '2022 – 2027',
        description:
          'Memimpin dan mengoordinasikan kegiatan organisasi, mengarahkan anggota dalam pelaksanaan program kerja, serta membangun kerja sama dan komunikasi antaranggota.',
      },
      {
        name: 'Himpunan Mahasiswa Teknik Informatika UNIKOM',
        role: 'Pengurus Divisi Kewirausahaan',
        period: '2024 – 2025',
        description:
          'Berpartisipasi dalam kegiatan dan program kerja divisi kewirausahaan serta bekerja sama dengan pengurus dalam pelaksanaan kegiatan organisasi.',
      },
    ],
    projectsData: [
      {
        title: 'Sistem Monitoring Water Meter Digital Berbasis IoT',
        category: 'Internet of Things · Skripsi',
        description:
          'Mengembangkan prototipe monitoring penggunaan air menggunakan ESP32 dan digital flowmeter. Data penggunaan dikirim ke aplikasi berbasis web untuk pemantauan dan pencatatan.',
        technologies: ['ESP32', 'Laravel', 'MySQL', 'IoT'],
        link: 'https://github.com/mufasyhabudin/project_water_meter',
      },
      {
        title: 'Sistem Inventori Gudang PT Pindad',
        category: 'Web Development · Project Internship',
        description:
          'Terlibat dalam pengembangan aplikasi inventori gudang berbasis web untuk mendukung pencatatan dan pengelolaan data barang pada Divisi Teknologi Informasi.',
        technologies: ['PHP', 'Laravel', 'MySQL'],
        link: 'https://github.com/mufasyhabudin/project-inventory-pindad.git',
      },
      {
        title: 'Personal Portfolio Website',
        category: 'Web Development · Personal Project',
        description:
          'Membangun website portofolio pribadi untuk menampilkan profil, pengalaman, kemampuan teknis, dan proyek yang pernah dikerjakan.',
        technologies: ['React', 'CSS', 'JavaScript'],
        link: 'https://github.com/mufasyhabudin/portfolio-mufa',
      },
    ],
    certificatesData: [
      {
        title: 'Sertifikat Kompetensi Data Analyst',
        issuer: 'BNSP',
        description:
          'Sertifikasi kompetensi profesional di bidang Data Analyst sebagai bukti kemampuan dalam proses pengolahan dan analisis data. (Aktif Sampai 2029)',
      },
      {
        title: 'MTCNA (MikroTik Certified Network Associate)',
        issuer: 'MikroTik',
        description:
          'Sertifikasi dasar dalam konfigurasi dan administrasi jaringan menggunakan MikroTik. (Kedaluwarsa 2024)',
      },
      {
        title: 'Sertifikat Ujian Hardware Komputer',
        issuer: 'Direktorat AP2SC – Universitas Komputer Indonesia',
        description:
          'Sertifikat kelulusan ujian kompetensi hardware komputer dengan predikat Baik Sekali, mencakup perakitan, instalasi, networking, dan troubleshooting komputer.',
      },
      {
        title: 'Certified Secure Computer User v2 (CSCU)',
        issuer: 'EC-Council',
        description:
          'Bukti kelulusan ujian CSCU v2 yang berfokus pada pemahaman keamanan komputer dan perlindungan informasi. (Kedaluwarsa 2023)',
      },
      {
        title: 'English Proficiency Test (EPT) Certificate',
        issuer: 'Language Center Universitas Komputer Indonesia',
        description:
          'Sertifikat hasil tes kemampuan bahasa Inggris sebagai bukti pengukuran kompetensi berbahasa Inggris.',
      },
      {
        title: 'Gemini Certified Student – University',
        issuer: 'Google for Education',
        description:
          'Kualifikasi yang menunjukkan pemahaman, keterampilan, dan kompetensi dasar dalam penggunaan teknologi Google AI. (Aktif Sampai 2029)',
      },
    ],
  },

  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      organization: 'Organization',
      projects: 'Projects',
      certificates: 'Certificates',
      contact: 'Contact',
      contactButton: 'Contact Me',
    },
    hero: {
      greeting: "HELLO, I'M",
      role: 'IT Support & Hardware Enthusiast',
      description:
        'An Informatics Engineering graduate with an interest in IT Support, hardware, and computer networking. Passionate about learning new technologies and continuously developing skills in information technology.',
      projects: 'View Projects',
      contact: 'Contact Me',
    },
    about: {
      eyebrow: 'GET TO KNOW ME',
      title: 'About Me',
      description1:
        'I am an Informatics Engineering graduate from Universitas Komputer Indonesia (UNIKOM). I have an interest in IT Support, IT Hardware, and computer networking. I have experience in computer troubleshooting, network installation, device configuration, and web-based application development.',
      description2:
        'I enjoy learning new technologies and continuously improving my skills through professional experience and personal projects.',
      education: 'Education',
      degree: 'Degree',
      study: 'Bachelor of Informatics Engineering – UNIKOM',
    },
    skills: {
      eyebrow: 'WHAT I CAN DO',
      title: 'Technical Skills',
      description:
        'Technical skills developed through education, practical experience, and projects.',
    },
    experience: {
      eyebrow: 'MY JOURNEY',
      title: 'Experience',
      description:
        'Professional experience, internships, and project involvement.',
    },
    organization: {
      eyebrow: 'BEYOND THE CLASSROOM',
      title: 'Organizational Experience',
      description:
        'Experience in organization, coordination, and leadership.',
    },
    projects: {
      eyebrow: 'SELECTED WORK',
      title: 'Projects',
      description:
        'Selected projects completed during my studies and independently.',
      link: 'View Project',
    },
    certificates: {
      eyebrow: 'LEARNING & DEVELOPMENT',
      title: 'Certificates',
      description:
        'Certifications and training that support my professional development.',
    },
    contact: {
      eyebrow: 'GET IN TOUCH',
      title: 'Contact',
      description:
        'Interested in discussing opportunities or collaboration? Feel free to contact me through the following channels.',
    },
    footer: {
      copyright: 'All rights reserved.',
      top: 'Back to top ↑',
    },
    skillsGroups: [
      {
        title: 'IT Support',
        skills: [
          'Computer Troubleshooting',
          'Windows Installation',
          'Printer Troubleshooting',
          'Software Installation',
          'Windows Configuration',
          'Printer Sharing',
          'Software Troubleshooting',
        ],
      },
      {
        title: 'Networking',
        skills: [
          'LAN Installation',
          'Fiber Optic',
          'IP Configuration',
          'Network Troubleshooting',
          'TCP/IP',
          'DHCP',
          'DNS',
          'Network Configuration',
        ],
      },
      {
        title: 'Hardware',
        skills: [
          'PC Assembly',
          'Hardware Maintenance',
          'Hardware Troubleshooting',
          'PC Diagnostics',
          'BIOS Configuration',
          'PC Maintenance',
        ],
      },
      {
        title: 'Programming & Database',
        skills: ['HTML', 'CSS', 'PHP', 'Laravel', 'MySQL'],
      },
      {
        title: 'Internet of Things',
        skills: ['ESP32', 'Digital Flowmeter', 'IoT Monitoring'],
      },
    ],
    experiences: [
      {
        company: 'PT Homeco Victoria Makmur Tbk',
        role: 'IT Hardware Intern',
        period: 'November 2026 – Present',
        description:
          'Support daily IT operations through computer installation and configuration, hardware maintenance, and troubleshooting of computer devices and printers.',
      },
      {
        company: 'PT Pindad (Persero)',
        role: 'Project Internship – Information Technology Division',
        period: 'September – October 2025',
        description:
          'Contributed to the development of a web-based warehouse inventory system to support item data management and record-keeping.',
      },
      {
        company: 'PT Netkrom Solusindo',
        role: 'IT Support / Network Installation Intern',
        period: '2021',
        description:
          'Installed computer networks using LAN cables and fiber optics. Assisted with computer and network connectivity troubleshooting, as well as technical support for computer and network devices.',
      },
    ],
    organizations: [
      {
        name: 'Karang Taruna RW 01 Cintaasih',
        role: 'Chairperson',
        period: '2022 – 2027',
        description:
          'Led and coordinated organizational activities, guided members in implementing work programs, and fostered teamwork and communication among members.',
      },
      {
        name: 'Informatics Engineering Student Association – UNIKOM',
        role: 'Entrepreneurship Division Committee Member',
        period: '2024 – 2025',
        description:
          'Participated in entrepreneurship division activities and work programs, collaborating with committee members to organize and carry out activities.',
      },
    ],
    projectsData: [
      {
        title: 'IoT-Based Digital Water Meter Monitoring System',
        category: 'Internet of Things · Thesis Project',
        description:
          'Developed a water usage monitoring prototype using ESP32 and a digital flowmeter. Usage data is sent to a web-based application for monitoring and record-keeping.',
        technologies: ['ESP32', 'Laravel', 'MySQL', 'IoT'],
        link: 'https://github.com/mufasyhabudin/project_water_meter',
      },
      {
        title: 'PT Pindad Warehouse Inventory System',
        category: 'Web Development · Project Internship',
        description:
          'Contributed to the development of a web-based warehouse inventory application to support item data recording and management within the Information Technology Division.',
        technologies: ['PHP', 'Laravel', 'MySQL'],
        link: 'https://github.com/mufasyhabudin/project-inventory-pindad.git',
      },
      {
        title: 'Personal Portfolio Website',
        category: 'Web Development · Personal Project',
        description:
          'Built a personal portfolio website to showcase my profile, experience, technical skills, and completed projects.',
        technologies: ['React', 'CSS', 'JavaScript'],
        link: 'https://github.com/mufasyhabudin/portfolio-mufa',
      },
    ],
    certificatesData: [
      {
        title: 'Data Analyst Competency Certificate',
        issuer: 'BNSP',
        description:
          'Professional competency certification in Data Analysis, demonstrating skills in data processing and analysis. (Valid through 2029)',
      },
      {
        title: 'MTCNA (MikroTik Certified Network Associate)',
        issuer: 'MikroTik',
        description:
          'Foundational certification in network configuration and administration using MikroTik. (Expired 2024)',
      },
      {
        title: 'Computer Hardware Examination Certificate',
        issuer: 'AP2SC Directorate – Universitas Komputer Indonesia',
        description:
          'Passed a computer hardware competency examination with a Very Good rating, covering PC assembly, installation, networking, and troubleshooting.',
      },
      {
        title: 'Certified Secure Computer User v2 (CSCU)',
        issuer: 'EC-Council',
        description:
          'Evidence of passing the CSCU v2 examination, covering computer security awareness and information protection. (Expired 2023)',
      },
      {
        title: 'English Proficiency Test (EPT) Certificate',
        issuer: 'Language Center – Universitas Komputer Indonesia',
        description:
          'English proficiency test certificate demonstrating an assessment of English language skills.',
      },
      {
        title: 'Gemini Certified Student – University',
        issuer: 'Google for Education',
        description:
          'Qualification demonstrating foundational knowledge, skills, and competencies in using Google AI technology. (Valid through 2029)',
      },
    ],
  },
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState(() => {
    try {
      return localStorage.getItem('portfolio-language') || 'id'
    } catch {
      return 'id'
    }
  })

  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark'
    } catch {
      return 'dark'
    }
  })

  useEffect(() => {
    document.documentElement.lang = language
    try {
      localStorage.setItem('portfolio-language', language)
    } catch {
      // The site still works when browser storage is unavailable.
    }
  }, [language])

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // The selected theme remains active for the current session.
    }
  }, [theme])

  // Scroll reveal animation
  useEffect(() => {
    const selectors = [
      '.hero-content',
      '.hero-image',
      '.section-heading',
      '.about-content',
      '.skills-grid > *',
      '.timeline-item',
      '.organization-grid > *',
      '.projects-grid > *',
      '.certificates-grid > *',
      '.contact-grid > *',
      '.footer',
    ]

    const selectorString = selectors.join(',')
    const elements = document.querySelectorAll(selectorString)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    )

    elements.forEach((element) => {
      element.classList.add('reveal')

      const siblings = Array.from(element.parentElement.children).filter(
        (child) => child.matches(selectorString)
      )

      const index = siblings.indexOf(element)

      element.style.setProperty(
        '--reveal-delay',
        `${Math.max(index, 0) * 120}ms`
      )

      observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const t = translations[language]

  return (
    <>
      <nav className="navbar">
        <div className="nav-links">
          <a href="#about">{t.nav.about}</a>
          <a href="#skills">{t.nav.skills}</a>
          <a href="#experience">{t.nav.experience}</a>
          <a href="#organization">{t.nav.organization}</a>
          <a href="#projects">{t.nav.projects}</a>
          <a href="#certificates">{t.nav.certificates}</a>
          <a href="#contact">{t.nav.contact}</a>
        </div>

        <div className="navbar-actions">
          <div className="language-switcher">
            <button
              className={language === 'id' ? 'active' : ''}
              onClick={() => setLanguage('id')}
              aria-label="Bahasa Indonesia"
            >
              ID
            </button>
            <button
              className={language === 'en' ? 'active' : ''}
              onClick={() => setLanguage('en')}
              aria-label="English"
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="theme-toggle"
            onClick={() =>
              setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
            }
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            <span className="theme-toggle-label">
              {theme === 'dark'
                ? language === 'id'
                  ? 'Terang'
                  : 'Light'
                : language === 'id'
                  ? 'Gelap'
                  : 'Dark'}
            </span>
          </button>

          <a href="#contact" className="nav-button">
            {t.nav.contactButton}
          </a>
        </div>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">{t.hero.greeting}</p>
            <h1>Muhamad Mufa Syhabudin, S.Kom.</h1>
            <h2>{t.hero.role}</h2>

            <p className="hero-description">{t.hero.description}</p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                {t.hero.projects}
              </a>
              <a href="#contact" className="secondary-button">
                {t.hero.contact}
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/mufasyhabudin"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/muhamad-mufa-a8a438362/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-image">
            <img src="/profile.jpeg" alt="Muhamad Mufa Syhabudin" />
          </div>
        </section>

        <section className="about section" id="about">
          <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

          <div className="about-content">
            <div className="about-description">
              <p>{t.about.description1}</p>
              <p>{t.about.description2}</p>
            </div>

            <div className="about-details">
              <p>
                <strong>{t.about.education}</strong>
                <span>{t.about.study}</span>
              </p>
              <p>
                <strong>IPK / GPA</strong>
                <span>3.27</span>
              </p>
              <p>
                <strong>{t.about.degree}</strong>
                <span>S.Kom.</span>
              </p>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionHeading
            eyebrow={t.skills.eyebrow}
            title={t.skills.title}
            description={t.skills.description}
          />

          <div className="skills-grid">
            {t.skillsGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionHeading
            eyebrow={t.experience.eyebrow}
            title={t.experience.title}
            description={t.experience.description}
          />

          <div className="timeline">
            {t.experiences.map((item) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <p className="timeline-period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="organization section" id="organization">
          <SectionHeading
            eyebrow={t.organization.eyebrow}
            title={t.organization.title}
            description={t.organization.description}
          />

          <div className="organization-grid">
            {t.organizations.map((item) => (
              <article className="content-card" key={item.name}>
                <p className="card-period">{item.period}</p>
                <h3>{item.role}</h3>
                <h4>{item.name}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="projects section" id="projects">
          <SectionHeading
            eyebrow={t.projects.eyebrow}
            title={t.projects.title}
            description={t.projects.description}
          />

          <div className="projects-grid">
            {t.projectsData.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="card-period">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="skill-list">
                  {project.technologies.map((tech) => (
                    <span className="skill-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.projects.link} <span>↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="certificates section" id="certificates">
          <SectionHeading
            eyebrow={t.certificates.eyebrow}
            title={t.certificates.title}
            description={t.certificates.description}
          />

          <div className="certificates-grid">
            {t.certificatesData.map((certificate) => (
              <article className="content-card" key={certificate.title}>
                <p className="card-period">{certificate.issuer}</p>
                <h3>{certificate.title}</h3>
                <p>{certificate.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section" id="contact">
          <SectionHeading
            eyebrow={t.contact.eyebrow}
            title={t.contact.title}
            description={t.contact.description}
          />

          <div className="contact-grid">
            <a className="contact-card" href="mailto:muhamadmufa88@gmail.com">
              <strong>Email</strong>
              <span>muhamadmufa88@gmail.com</span>
            </a>

            <a
              className="contact-card"
              href="https://www.linkedin.com/in/muhamad-mufa-a8a438362/"
              target="_blank"
              rel="noreferrer"
            >
              <strong>LinkedIn</strong>
              <span>linkedin.com/in/muhamad-mufa</span>
            </a>

            <a
              className="contact-card"
              href="https://github.com/mufasyhabudin"
              target="_blank"
              rel="noreferrer"
            >
              <strong>GitHub</strong>
              <span>github.com/mufasyhabudin</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>
          © {new Date().getFullYear()} Muhamad Mufa Syhabudin.{' '}
          {t.footer.copyright}
        </p>
        <a href="#home">{t.footer.top}</a>
      </footer>
    </>
  )
}

export default App
