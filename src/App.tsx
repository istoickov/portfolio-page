import { useState, useEffect } from 'react';
import avatar from './avatar.png';

// Portfolio Data from CV
const portfolioData = {
  name: "Ivan Stoichkov",
  title: "Senior Python Developer",
  location: "Macedonia",
  email: "iv.stoickov@gmail.com",
  phone: "+389 (0)78 221 198",
  linkedin: "https://linkedin.com/in/stoickov",
  summary: "Experienced Python Developer with 8+ years building and maintaining web applications. Skilled in APIs, integrations, full-stack development, and data engineering (ETL pipelines, data processing, SQL/NoSQL).",
  experience: [
    {
      company: "Arch Systems IO",
      position: "Data Engineer / Senior Software Engineer",
      period: "Dec 2025 - Present",
      description: "Designed and maintained ETL pipelines and data architectures, processing large-scale datasets into standardized models; built backend services, implemented async workflows, performed data analysis and validation, monitored system performance, supported deployment, and ensured data accuracy, reliability, and team efficiency.",
      technologies: "Python, Django, SQL, Pydantic, Pandas, RabbitMQ, Grafana, Jupyter Notebooks, JSON/XML/Parquet, AI tools (ChatGPT, Claude)"
    },
    {
      company: "Luxe Software",
      position: "Senior Software Engineer",
      period: "Jun 2025 - Nov 2025",
      description: "Developed backend and full-stack solutions, taking ownership of projects and driving technical decisions; improved system reliability and performance, and collaborated with cross-functional teams to deliver scalable, high-quality software.",
      technologies: "Python, Django, Docker, Vue.js"
    },
    {
      company: "Valtech",
      position: "Senior Software Engineer",
      period: "Apr 2024 - Jun 2025",
      description: "Designed and developed serverless, event-driven microservices for fintech loan management and payment systems; implemented backend components, business logic, and third-party webhook integrations; ensured scalability, security, and performance; led feature scoping and technical decisions.",
      technologies: "Python, Django, AWS Lambda, PostgreSQL, SQS, S3, Docker, Kubernetes, event-driven architecture, webhooks, unit & integration testing"
    },
    {
      company: "Iprova",
      position: "Senior Software Engineer",
      period: "Mar 2023 - Apr 2024",
      description: "Developed backend and full-stack components for a data-driven project, including ETL pipelines and core functionalities; built and maintained a custom Python library and Django management commands; improved performance through parallel processing; implemented security and data solutions.",
      technologies: "Python, Django, Vue.js, PostgreSQL, Elasticsearch, Docker, Kubernetes, multithreading, multiprocessing, unit & integration testing"
    },
    {
      company: "Polar Cape",
      position: "Senior Software Engineer",
      period: "Mar 2022 - Mar 2023",
      description: "Developed backend components and REST APIs for a fintech risk management system, improving performance and implementing secure, scalable solutions; structured code using functional programming practices; managed dependencies and deployments with Docker and AWS ECS.",
      technologies: "Python, FastAPI, Pydantic, Poetry, Docker, AWS ECS, AWS S3, DVC, GitHub Actions, CI/CD pipelines, unit & integration testing"
    },
    {
      company: "Musala Soft",
      position: "Mid/Senior Software Engineer",
      period: "Jul 2021 - Mar 2022",
      description: "Developed backend components and contributed as a Data/Backend Engineer on a data-driven project, handling data gathering, cleaning, and storage for analysis; optimized Elasticsearch queries and index structures for efficient data retrieval.",
      technologies: "Python, Django, Elasticsearch"
    },
    {
      company: "Intertec.io",
      position: "Mid Software Engineer",
      period: "Nov 2020 - Jul 2021",
      description: "Developed serverless backend solutions for a medical software system using AWS Lambda to collect, process, and standardize data from multiple APIs; built real-time data pipelines as a Data/Backend Engineer using Scala and Spark.",
      technologies: "Python, AWS Lambda, Scala, Apache Spark"
    },
    {
      company: "The Big Search",
      position: "Junior/Mid Software Engineer",
      period: "Jul 2018 - Nov 2020",
      description: "Built interactive web solutions and APIs with Django, managing large datasets using Pandas and relational databases; implemented OAuth 2.0 authentication, Elasticsearch setup, and data migration from RDBMS for optimized querying; developed ML/NLP algorithms for automation and data tagging.",
      technologies: "Python, Django (WSGI), OAuth 2.0, LAMP stack, MySQL, SQLite, Redis, Elasticsearch, Pandas, BeautifulSoup, Selenium, NLP/ML libraries, JSON/REST APIs, Linux"
    }
  ],
  education: {
    institution: "Brainster",
    degree: "Data Science/Python Mentor",
    period: "May 2021 - Apr 2023",
    details: "Conducting Macedonian and international (English) online courses with numerous examples and exercises"
  },
  skills: {
    languages: ["Python", "Django", "FastAPI", "Flask", "Vue.js", "WSGI"],
    backend: ["REST APIs", "Full-stack Development", "Microservices", "ETL Pipelines"],
    data: ["Pandas", "Elasticsearch", "SQL/NoSQL", "NLP", "ML Algorithms"],
    cloud: ["AWS Lambda", "ECS", "S3", "Docker", "Kubernetes", "CI/CD"],
    tools: ["DVC", "RabbitMQ", "Grafana", "BeautifulSoup", "Selenium"],
    other: ["Pydantic", "Multithreading", "Multiprocessing", "Linux OS", "Agile", "Mentoring"]
  },
  projects: [
    {
      name: "Socially Powerful",
      description: "ML/Software Engineer - Built Django REST API and web scraping system to collect data from social media providers; gathered, processed, and stored data efficiently in a MySQL database for further analysis.",
      technologies: ["Python", "Django", "REST API", "MySQL", "BeautifulSoup", "Selenium"]
    },
    {
      name: "Influencers Club",
      description: "Full Stack Software Engineer - Developed and maintained backend for a marketing platform using Python and Django; implemented subscription payment components with Stripe on both backend and frontend; supported frontend development using vanilla JS, TypeScript, and jQuery.",
      technologies: ["Python", "Django", "Stripe", "JavaScript", "TypeScript", "jQuery", "REST API"]
    }
  ],
  languages: [
    { language: "Macedonian", level: "Native" },
    { language: "English", level: "Professional Working" }
  ]
};

// Icons
const CodeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="16 18 22 12 16 6"></polyline>
    <polyline points="8 6 2 12 8 18"></polyline>
  </svg>
);

const BriefcaseIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
  </svg>
);

const GraduationCapIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
  </svg>
);

const CpuIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect>
    <rect x="9" y="9" width="6" height="6"></rect>
    <line x1="9" y1="1" x2="9" y2="4"></line>
    <line x1="15" y1="1" x2="15" y2="4"></line>
    <line x1="9" y1="20" x2="9" y2="23"></line>
    <line x1="15" y1="20" x2="15" y2="23"></line>
    <line x1="20" y1="9" x2="23" y2="9"></line>
    <line x1="20" y1="14" x2="23" y2="14"></line>
    <line x1="1" y1="9" x2="4" y2="9"></line>
    <line x1="1" y1="14" x2="4" y2="14"></line>
  </svg>
);

const FolderIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
  </svg>
);

const MailIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
    <polyline points="22,6 12,13 2,6"></polyline>
  </svg>
);

const PhoneIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
  </svg>
);

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.209 24 24 23.227 24 22.271V1.729C24 .774 23.209 0 22.225 0h.003z"/>
  </svg>
);

const MenuIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="12" x2="21" y2="12"></line>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <line x1="3" y1="18" x2="21" y2="18"></line>
  </svg>
);

const XIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

// Animated background
function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[100px]"></div>
    </div>
  );
}

// Section Title
function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-center mb-12">
      <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">{children}</h2>
      <div className="w-12 h-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
    </div>
  );
}

// Navbar
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['About', 'Experience', 'Education', 'Skills', 'Projects', 'Contact'];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-5xl mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-lg font-bold text-white">
          <span className="text-blue-400">{'<'}</span>IS<span className="text-blue-400">{'/>'}</span>
        </a>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-400 hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
        <button className="md:hidden text-slate-400" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-950 py-4 border-t border-slate-800">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="block px-6 py-2 text-slate-400" onClick={() => setMobileMenuOpen(false)}>
              {item}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

// Hero
function Hero() {
  return (
    <section id="about" className="min-h-screen flex items-center pt-24">
      <AnimatedBackground />
      <div className="max-w-5xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-medium mb-5">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
            Available for work
          </div>
          <p className="text-blue-400 text-sm font-medium mb-2">Hello, I'm</p>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{portfolioData.name}</h1>
          <p className="text-lg text-blue-400 font-medium mb-4">{portfolioData.title}</p>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">{portfolioData.summary}</p>
          <div className="flex gap-3">
            <a href="#contact" className="px-5 py-2.5 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-sm font-medium rounded-lg">
              Get in Touch
            </a>
            <a href="#projects" className="px-5 py-2.5 border border-slate-700 text-slate-300 text-sm font-medium rounded-lg">
              View Projects
            </a>
          </div>
          <div className="flex gap-4 mt-6">
            <a href={portfolioData.linkedin} className="text-slate-500 hover:text-blue-400">
              <LinkedinIcon className="w-5 h-5" />
            </a>
            <a href={`mailto:${portfolioData.email}`} className="text-slate-500 hover:text-blue-400">
              <MailIcon className="w-5 h-5" />
            </a>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 p-[3px] flex items-center justify-center">
            <img
              src={avatar}
              alt="Ivan Stoichkov"
              className="w-full h-full object-cover rounded-full border-4 border-blue-500 shadow-lg"
              style={{ background: '#1e293b' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

// Experience
function Experience() {
  return (
    <section id="experience" className="py-16 bg-slate-950/50">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>Experience</SectionTitle>
        <div className="space-y-4">
          {portfolioData.experience.map((exp, index) => (
            <div key={index} className="bg-slate-900/50 rounded-lg p-5 border border-slate-800">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-3">
                <div>
                  <h3 className="text-base font-semibold text-white">{exp.position}</h3>
                  <p className="text-sm text-cyan-400">{exp.company}</p>
                </div>
                <span className="text-xs text-slate-500 bg-slate-800 px-2 py-1 rounded">{exp.period}</span>
              </div>
              <p className="text-sm text-slate-400 mb-3 leading-relaxed">{exp.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {exp.technologies.split(', ').map((tech, i) => (
                  <span key={i} className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Education
function Education() {
  return (
    <section id="education" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>Education & Mentoring</SectionTitle>
        <div className="max-w-xl mx-auto">
          <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-800">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <GraduationCapIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{portfolioData.education.institution}</h3>
                <p className="text-sm text-blue-400">{portfolioData.education.period}</p>
              </div>
            </div>
            <p className="text-sm text-slate-300 mb-2">{portfolioData.education.degree}</p>
            <p className="text-xs text-slate-500">{portfolioData.education.details}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Skills
function Skills() {
  const skillCategories = [
    { title: "Languages & Frameworks", skills: portfolioData.skills.languages, icon: CodeIcon },
    { title: "Backend", skills: portfolioData.skills.backend, icon: BriefcaseIcon },
    { title: "Data & ML", skills: portfolioData.skills.data, icon: CpuIcon },
    { title: "Cloud & DevOps", skills: portfolioData.skills.cloud, icon: FolderIcon }
  ];

  return (
    <section id="skills" className="py-16 bg-slate-950/50">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>Skills</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-4">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-slate-900/50 rounded-lg p-5 border border-slate-800">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <h3 className="text-sm font-semibold text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.skills.map((skill, skillIndex) => (
                    <span key={skillIndex} className="px-2 py-0.5 bg-slate-800 text-slate-400 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// Projects
function Projects() {
  return (
    <section id="projects" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <SectionTitle>Projects</SectionTitle>
        <div className="grid sm:grid-cols-2 gap-4">
          {portfolioData.projects.map((project, index) => (
            <div key={index} className="bg-slate-900/50 rounded-lg p-5 border border-slate-800">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center">
                  <FolderIcon className="w-4 h-4 text-orange-400" />
                </div>
                <h3 className="text-sm font-semibold text-white">{project.name}</h3>
              </div>
              <p className="text-xs text-slate-400 mb-3 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className="px-2 py-0.5 bg-slate-800 text-slate-500 text-xs rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Contact
function Contact() {
  const contactItems = [
    { icon: MailIcon, label: "Email", value: portfolioData.email, href: `mailto:${portfolioData.email}` },
    { icon: PhoneIcon, label: "Phone", value: portfolioData.phone, href: `tel:${portfolioData.phone}` },
    { icon: MapPinIcon, label: "Location", value: portfolioData.location, href: null },
    { icon: LinkedinIcon, label: "LinkedIn", value: "View Profile", href: portfolioData.linkedin }
  ];

  return (
    <section id="contact" className="py-16 bg-slate-950/50">
      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle>Get in Touch</SectionTitle>
        <div className="bg-slate-900/50 rounded-lg p-6 border border-slate-800">
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {contactItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <a key={index} href={item.href || undefined} className={`flex items-center gap-3 p-3 bg-slate-800/30 rounded-lg ${item.href ? 'hover:bg-slate-800/50' : ''}`}>
                  <Icon className="w-4 h-4 text-blue-400" />
                  <div>
                    <p className="text-xs text-slate-500">{item.label}</p>
                    <p className="text-sm text-white">{item.value}</p>
                  </div>
                </a>
              );
            })}
          </div>
          <div className="border-t border-slate-800 pt-4">
            <h3 className="text-xs font-medium text-slate-400 mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {portfolioData.languages.map((lang, index) => (
                <div key={index} className="flex items-center gap-1.5 bg-slate-800/30 px-3 py-1.5 rounded">
                  <span className="text-sm text-white">{lang.language}</span>
                  <span className="text-slate-600">•</span>
                  <span className="text-sm text-blue-400">{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-6 border-t border-slate-900">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <p className="text-xs text-slate-500">© 2026 {portfolioData.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}

// Main App
function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <Navbar />
      <Hero />
      <Experience />
      <Education />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;