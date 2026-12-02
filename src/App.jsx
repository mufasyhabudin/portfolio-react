
import './App.css'

const skillGroups = [
  {
    title: 'IT Support',
    skills: ['Computer Troubleshooting', 'Windows Installation', 'Printer Troubleshooting', 'Software Installation',
      'Windows Configuration', 'Printer Sharing', 'Software Troubleshooting'],
  },
  {
    title: 'Networking',
    skills: ['LAN Installation', 'Fiber Optic', 'IP Configuration', 'Network Troubleshooting'
      , 'TCP/IP', 'DHCP', 'DNS', 'Network Configuration'],
  },
  {
    title: 'Hardware',
    skills: ['PC Assembly', 'Hardware Maintenance', 'Hardware Troubleshooting', 'PC Diagnostics', 'BIOS Configuration', 'PC Maintenance'],
  },
  {
    title: 'Programming & Database',
    skills: ['HTML', 'CSS', 'PHP', 'Laravel', 'MySQL'],
  },
  {
    title: 'Internet of Things',
    skills: ['ESP32', 'Digital Flowmeter', 'IoT Monitoring'],
  },
]

const experiences = [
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
    period: 'Maret - Mei 2021',
    description:
      'Melakukan instalasi jaringan komputer menggunakan kabel LAN dan fiber optik. Membantu troubleshooting komputer dan konektivitas jaringan. Mendukung kebutuhan teknis perangkat komputer dan jaringan.',
  },
]

const organizations = [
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
]

const projects = [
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
    link: '',
  },
  {
    title: 'Personal Portfolio Website',
    category: 'Web Development · Personal Project',
    description:
      'Membangun website portofolio pribadi untuk menampilkan profil, pengalaman, kemampuan teknis, dan proyek yang pernah dikerjakan.',
    technologies: ['React', 'CSS', 'JavaScript'],
    link: 'https://github.com/mufasyhabudin/portfolio-mufa',
  },
]

const certificates = [
  {
    title: 'Sertifikat Kompetensi Data Analyst',
    issuer: 'BNSP',
    description:
      'Sertifikasi kompetensi profesional di bidang Data Analyst sebagai bukti kemampuan dalam proses pengolahan dan analisis data.',
  },
  {
    title: 'Sertifikat Kompetensi Hardware Komputer',
    issuer: 'Direktorat AP2SC – Universitas Komputer Indonesia',
    description:
      'Sertifikat pelatihan kompetensi di bidang perangkat keras komputer, meliputi pengenalan komponen, perakitan, dan pemeliharaan komputer.',
  },
  {
    title: 'MTCNA (MikroTik Certified Network Associate)',
    issuer: 'Mikrotik',
    description:
      'Sertifikasi dasar konfigurasi dan administrasi jaringan menggunakan MikroTik. (Expired 2024)',
  },
   {
    title: 'Certified Secure Computer User v2 (CSCU)',
    issuer: 'EC-Council',
    description:
      'Sertifikasi keamanan komputer yang berfokus pada pemahaman dasar keamanan informasi, perlindungan data, dan praktik penggunaan komputer secara aman. (Expired 2023)',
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
      'Kualifikasi yang menunjukkan pemahaman, keterampilan, dan kompetensi dasar dalam penggunaan teknologi Google AI. (Expired 2029)',
  },
]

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
  return (
    <>
      <nav className="navbar">
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#organization">Organization</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Contact Me</a>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>
            <h1>Muhamad Mufa Syhabudin, S.Kom.</h1>
            <h2>IT Support & Hardware Enthusiast</h2>

            <p className="hero-description">
              Fresh graduate Teknik Informatika yang tertarik pada bidang
              IT Support, hardware, dan jaringan komputer. Senang mempelajari
              teknologi baru dan mengembangkan kemampuan di bidang teknologi informasi.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">Lihat Proyek</a>
              <a href="#contact" className="secondary-button">Hubungi Saya</a>
            </div>

            <div className="social-links">
              <a href="https://github.com/mufasyhabudin" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/muhamad-mufa-a8a438362/" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>

          <div className="hero-image">
            <img src="/profile.jpeg" alt="Muhamad Mufa Syhabudin" />
          </div>
        </section>

        <section className="about section" id="about">
          <SectionHeading eyebrow="GET TO KNOW ME" title="About Me" />

          <div className="about-content">
            <div className="about-description">
              <p>
                Saya merupakan lulusan S1 Teknik Informatika dari Universitas Komputer Indonesia (UNIKOM). 
                Memiliki ketertarikan pada bidang IT Support, IT Hardware, dan jaringan komputer.
                Memiliki pengalaman dalam troubleshooting perangkat komputer, instalasi jaringan, 
                konfigurasi perangkat, serta pengembangan aplikasi berbasis web. 
              </p>
              <p>
                Saya senang mempelajari teknologi baru dan terus mengembangkan kemampuan 
                melalui pengalaman kerja maupun proyek.
              </p>
            </div>

            <div className="about-details">
              <p><strong>Pendidikan</strong><span>S1 Teknik Informatika – UNIKOM</span></p>
              <p><strong>IPK</strong><span>3.27</span></p>
              <p><strong>Gelar</strong><span>S.Kom.</span></p>
            </div>
          </div>
        </section>

        <section className="skills section" id="skills">
          <SectionHeading
            eyebrow="WHAT I CAN DO"
            title="Technical Skills"
            description="Kemampuan teknis yang saya pelajari dan kembangkan melalui pendidikan, pengalaman, serta proyek."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span className="skill-tag" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <SectionHeading
            eyebrow="MY JOURNEY"
            title="Experience"
            description="Pengalaman kerja, magang, dan keterlibatan dalam proyek."
          />

          <div className="timeline">
            {experiences.map((item) => (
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
            eyebrow="BEYOND THE CLASSROOM"
            title="Organizational Experience"
            description="Pengalaman berorganisasi, koordinasi, dan kepemimpinan."
          />

          <div className="organization-grid">
            {organizations.map((item) => (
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
            eyebrow="SELECTED WORK"
            title="Projects"
            description="Beberapa proyek yang pernah saya kerjakan selama kuliah maupun secara mandiri."
          />

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="card-period">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="skill-list">
                  {project.technologies.map((tech) => (
                    <span className="skill-tag" key={tech}>{tech}</span>
                  ))}
                </div>

                {project.link && (
                  <a
                    className="project-link"
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Lihat Proyek <span>↗</span>
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="certificates section" id="certificates">
          <SectionHeading
            eyebrow="LEARNING & DEVELOPMENT"
            title="Certificates"
            description="Sertifikasi dan pelatihan yang mendukung pengembangan kompetensi."
          />

          <div className="certificates-grid">
            {certificates.map((certificate) => (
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
            eyebrow="GET IN TOUCH"
            title="Contact"
            description="Tertarik untuk berdiskusi atau memiliki kesempatan kerja sama? Silakan hubungi saya melalui kontak berikut."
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
        <p>© {new Date().getFullYear()} Muhamad Mufa Syhabudin. All rights reserved.</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
