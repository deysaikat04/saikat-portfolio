"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./page.module.css";

const NAV_LINKS = [
  "About",
  "Skills",
  "Experience",
  "Projects",
  "Education",
  "Contact",
];

const SKILLS = {
  Frontend: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "Redux Toolkit",
    "React Query",
    "Tailwind CSS",
    "HTML5 / CSS3",
  ],
  Backend: [
    "Node.js",
    "NestJS",
    "Express.js",
    "REST APIs",
    "Microservices",
    "GraphQL",
    "Prisma",
  ],
  Databases: [
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Redis",
    "Firestore",
    "Firebase",
  ],
  "Cloud & DevOps": [
    "Microsoft Azure",
    "AWS",
    "GCP",
    "Docker",
    "Kubernetes",
    "CI/CD",
    "Azure DevOps",
    "GitHub Actions",
  ],
  Testing: [
    "Playwright",
    "Jest",
    "Enzyme",
    "React Testing Library",
    "SonarQube",
  ],
  "AI & Emerging": [
    "LLMs",
    "Prompt Engineering",
    "AI Agents",
    "RAG Architecture",
    "Vector Databases",
  ],
};

const EXPERIENCE = [
  {
    company: "Emirates NBD",
    role: "Software Engineer",
    period: "Nov 2024 – Present",
    location: "Dubai, UAE",
    tag: "Current",
    bullets: [
      "Develop and maintain Node.js & NestJS microservices powering mission-critical banking APIs in a 24/7 regulated environment.",
      "Engineer React.js & TypeScript features for customer-facing banking applications with WCAG compliance and OWASP standards.",
      "Leveraged Generative AI for meeting transcription, code reviews, and API design, accelerating software delivery.",
      "Collaborated with security, compliance, and product squads ensuring zero regulatory incidents.",
    ],
  },
  {
    company: "PropertyLoop",
    role: "Development Team Lead",
    period: "Jan 2023 – Nov 2024",
    location: "London, UK (Remote)",
    tag: "Team Lead",
    bullets: [
      "Led a team of 6 engineers — code reviews, sprint planning, architecture decisions, and Agile delivery.",
      "Redesigned core search with Next.js, React Query & NestJS — page load from 3s to under 1s (65%+ improvement).",
      "Architected property analytics platform driving 35% increase in feature engagement.",
      "Implemented CI/CD on Azure DevOps, reducing deployment failures by 40%.",
    ],
  },
  {
    company: "PropertyLoop",
    role: "Full Stack Developer",
    period: "Mar 2022 – Dec 2022",
    location: "London, UK (Remote)",
    tag: "Full Stack",
    bullets: [
      "Revamped property ad integrations with Azure Functions & event-driven architecture — 76% reduction in production issues.",
      "Built company-wide RBAC + SSO system, improving security posture by 24%.",
      "Delivered internal CRM for 1,000+ agents using React.js, NestJS, Prisma & TypeScript.",
    ],
  },
  {
    company: "Infosys",
    role: "Systems Engineer",
    period: "Jan 2020 – Jan 2022",
    location: "Bhubaneswar, India",
    tag: "Engineer",
    bullets: [
      "Built React enterprise apps serving 10,000+ users with Node.js/Express REST APIs.",
      "Optimised MySQL queries, reducing API response times by 50%.",
      "Elevated test coverage from 60% to 90% using Jest and automated testing practices.",
    ],
  },
];

const PROJECTS = [
  {
    name: "FinFlow — Personal Finance Dashboard",
    description:
      "A real-time personal finance tracker with bank account aggregation, spending analytics, and AI-powered budget recommendations. Built with Next.js, NestJS, PostgreSQL, and OpenAI API.",
    tech: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "OpenAI API",
      "Tailwind CSS",
      "Docker",
    ],
    highlights: [
      "Real-time transaction sync",
      "AI budget insights",
      "Multi-currency support",
    ],
    status: "Side Project",
  },
  {
    name: "PropScout — Real Estate Market Analyser",
    description:
      "A property market intelligence tool with interactive heatmaps, price trend forecasting, and neighbourhood analytics. Processes 500K+ property listings using event-driven microservices.",
    tech: [
      "React.js",
      "Node.js",
      "MongoDB",
      "Redis",
      "Azure Functions",
      "Google Maps API",
    ],
    highlights: [
      "500K+ listings processed",
      "ML price forecasting",
      "Interactive heatmaps",
    ],
    status: "Side Project",
  },
];

const TITLES = [
  "Senior Software Engineer",
  "Full Stack Developer",
  "React & Node.js Expert",
  "FinTech Engineer",
  "Cloud-Native Builder",
  "Team Lead & Mentor",
];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [chatMsg, setChatMsg] = useState("");
  const [chatLog, setChatLog] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const chatEndRef = useRef(null);
  const [titleIndex, setTitleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentTitle = TITLES[titleIndex];
    let timeout;

    if (!isDeleting) {
      // Typing forward
      if (typed.length < currentTitle.length) {
        timeout = setTimeout(() => {
          setTyped(currentTitle.slice(0, typed.length + 1));
        }, 70);
      } else {
        // Finished typing, pause then start deleting
        timeout = setTimeout(() => setIsDeleting(true), 2000);
      }
    } else {
      // Deleting backward
      if (typed.length > 0) {
        timeout = setTimeout(() => {
          setTyped(typed.slice(0, typed.length - 1));
        }, 40);
      } else {
        // Finished deleting, move to next title
        setIsDeleting(false);
        setTitleIndex((prev) => (prev + 1) % TITLES.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [typed, isDeleting, titleIndex]);


  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          console.log("::e.target.id", e.target.id);
          
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.3 },
    );
    NAV_LINKS.forEach((s) => {
      const el = document.getElementById(s.toLowerCase());
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatLog]);

  const sendChat = async () => {
    if (!chatMsg.trim() || chatLoading) return;
    const userMsg = chatMsg.trim();
    setChatMsg("");
    setChatLog((prev) => [...prev, { role: "user", text: userMsg }]);
    setChatLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          system: `You are Saikat Dey's portfolio assistant. Saikat is a Senior Software Engineer with 6+ years of experience in React.js, TypeScript, Node.js, NestJS, and cloud-native architectures. He currently works at Emirates NBD in Dubai. He has led teams, won the Best Project & GEM Awards at ENBD in 2025, and previously worked at PropertyLoop (UK) and Infosys (India). Answer questions about his experience, skills, and availability in a friendly, professional tone. Keep answers concise. If asked about hiring, say he is open to exciting senior engineering opportunities.`,
          messages: [{ role: "user", content: userMsg }],
        }),
      });
      const data = await res.json();
      const reply =
        data.content?.[0]?.text ||
        "I couldn't get a response right now. Please email me directly!";
      setChatLog((prev) => [...prev, { role: "assistant", text: reply }]);
    } catch {
      setChatLog((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "Something went wrong. Reach out at dsaikat378@gmail.com!",
        },
      ]);
    }
    setChatLoading(false);
  };

  const scrollTo = (id) => {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className={styles.root}>
      {/* NAV */}
      <nav className={styles.nav}>
        <div className={styles.navInner}>
          <span className={styles.logo}>
            SD<span className={styles.dot}>.</span>
          </span>
          <ul className={styles.navLinks}>
            {NAV_LINKS.map((l) => (
              <li key={l}>
                <button
                  className={`${styles.navLink} ${activeSection === l.toLowerCase() ? styles.navLinkActive : ""}`}
                  onClick={() => scrollTo(l)}
                >
                  {l}
                </button>
              </li>
            ))}
          </ul>
          <a href="/Saikat_Dey_Resume.pdf" download className={styles.navCta}>
            Download CV
          </a>
          <button
            className={styles.burger}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
        {menuOpen && (
          <div className={styles.mobileMenu}>
            {NAV_LINKS.map((l) => (
              <button
                key={l}
                className={styles.mobileLink}
                onClick={() => scrollTo(l)}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>

      {/* HERO */}
      <section id="about" className={styles.hero}>
        <div className={styles.heroGrid}>
          <div className={styles.heroLeft}>
            <span className={styles.eyebrow}>👋 Based in Dubai, UAE</span>
            <h1 className={styles.heroName}>Saikat Dey</h1>
            <h2 className={styles.heroRole}>
              <span className={styles.typed}>{typed}</span>
              <span className={styles.cursor}>|</span>
            </h2>
            <p className={styles.heroBio}>
              Full-Stack Engineer with <strong>6+ years</strong> building
              secure, scalable systems across Banking, FinTech & PropTech.
              Currently at <strong>Emirates NBD</strong>, engineering
              mission-critical applications trusted by millions. Passionate
              about clean architecture, team leadership, and AI-powered
              engineering.
            </p>
            <div className={styles.heroBadges}>
              <span className={styles.badge}>
                🏆 Best Project Award — ENBD 2025
              </span>
              <span className={styles.badge}>🏅 GEM Award — ENBD 2025</span>
              <span className={styles.badge}>
                ⚡ Former Team Lead · 6 Engineers
              </span>
            </div>
            <div className={styles.heroActions}>
              <button
                className={styles.btnPrimary}
                onClick={() => scrollTo("contact")}
              >
                Hire Me
              </button>
              <button
                className={styles.btnSecondary}
                onClick={() => scrollTo("contact")}
              >
                Chat with Me
              </button>
            </div>
            <div className={styles.socials}>
              <a
                href="mailto:dsaikat378@gmail.com"
                className={styles.socialLink}
                title="Email"
              >
                ✉
              </a>
              <a
                href="https://linkedin.com/in/iamsaikat"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="LinkedIn"
              >
                in
              </a>
              <a
                href="https://github.com/deysaikat04"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialLink}
                title="GitHub"
              >
                GH
              </a>
              <a
                href="tel:+9710585482190"
                className={styles.socialLink}
                title="Phone"
              >
                ☎
              </a>
            </div>
          </div>
          <div className={styles.heroRight}>
            <div className={styles.terminalCard}>
              <div className={styles.terminalBar}>
                <span className={styles.dot1} />
                <span className={styles.dot2} />
                <span className={styles.dot3} />
                <span className={styles.terminalTitle}>
                  saikat@portfolio ~{" "}
                </span>
              </div>
              <div className={styles.terminalBody}>
                <p>
                  <span className={styles.tGreen}>const</span>{" "}
                  <span className={styles.tBlue}>engineer</span> = {"{"}
                </p>
                <p>
                  &nbsp;&nbsp;name:{" "}
                  <span className={styles.tYellow}>"Saikat Dey"</span>,
                </p>
                <p>
                  &nbsp;&nbsp;role:{" "}
                  <span className={styles.tYellow}>
                    "Senior Software Engineer"
                  </span>
                  ,
                </p>
                <p>
                  &nbsp;&nbsp;location:{" "}
                  <span className={styles.tYellow}>"Dubai, UAE 🇦🇪"</span>,
                </p>
                <p>
                  &nbsp;&nbsp;experience:{" "}
                  <span className={styles.tOrange}>6</span>,
                </p>
                <p>
                  &nbsp;&nbsp;stack: [
                  <span className={styles.tYellow}>"React"</span>,{" "}
                  <span className={styles.tYellow}>"Node.js"</span>,{" "}
                  <span className={styles.tYellow}>"NestJS"</span>],
                </p>
                <p>
                  &nbsp;&nbsp;awards: [
                  <span className={styles.tYellow}>"Best Project"</span>,{" "}
                  <span className={styles.tYellow}>"GEM Award"</span>],
                </p>
                <p>
                  &nbsp;&nbsp;openToWork:{" "}
                  <span className={styles.tGreen}>true</span>,
                </p>
                <p>{"}"}</p>
                <p className={styles.tComment}>
                  // Let's build something great together
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.statsRow}>
          {[
            ["6+", "Years Experience"],
            ["3", "Companies"],
            ["10K+", "Users Impacted"],
            ["76%", "Bug Reduction"],
            ["35%", "Engagement Uplift"],
          ].map(([n, l]) => (
            <div key={l} className={styles.stat}>
              <span className={styles.statNum}>{n}</span>
              <span className={styles.statLabel}>{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>02 / Skills</span>
            <h2 className={styles.sectionTitle}>Technical Arsenal</h2>
            <p className={styles.sectionSub}>
              Technologies I use to build, scale, and ship.
            </p>
          </div>
          <div className={styles.skillsGrid}>
            {Object.entries(SKILLS).map(([cat, items]) => (
              <div key={cat} className={styles.skillCard}>
                <h3 className={styles.skillCat}>{cat}</h3>
                <div className={styles.skillTags}>
                  {items.map((s) => (
                    <span key={s} className={styles.skillTag}>
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>03 / Experience</span>
            <h2 className={styles.sectionTitle}>Where I've Worked</h2>
            <p className={styles.sectionSub}>
              6+ years building systems that scale and matter.
            </p>
          </div>
          <div className={styles.timeline}>
            {EXPERIENCE.map((exp, i) => (
              <div key={i} className={styles.timelineItem}>
                <div className={styles.timelineDot} />
                <div className={styles.timelineCard}>
                  <div className={styles.timelineTop}>
                    <div>
                      <h3 className={styles.expRole}>{exp.role}</h3>
                      <p className={styles.expCompany}>
                        {exp.company} ·{" "}
                        <span className={styles.expLocation}>
                          {exp.location}
                        </span>
                      </p>
                    </div>
                    <div className={styles.expMeta}>
                      <span className={styles.expTag}>{exp.tag}</span>
                      <span className={styles.expPeriod}>{exp.period}</span>
                    </div>
                  </div>
                  <ul className={styles.expBullets}>
                    {exp.bullets.map((b, j) => (
                      <li key={j}>{b}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>04 / Projects</span>
            <h2 className={styles.sectionTitle}>Things I've Built</h2>
            <p className={styles.sectionSub}>
              Side projects exploring new ideas and architectures.
            </p>
          </div>
          <div className={styles.projectsGrid}>
            {PROJECTS.map((p, i) => (
              <div key={i} className={styles.projectCard}>
                <div className={styles.projectTop}>
                  <span className={styles.projectStatus}>{p.status}</span>
                  <h3 className={styles.projectName}>{p.name}</h3>
                  <p className={styles.projectDesc}>{p.description}</p>
                </div>
                <div className={styles.projectHighlights}>
                  {p.highlights.map((h) => (
                    <span key={h} className={styles.highlight}>
                      ✓ {h}
                    </span>
                  ))}
                </div>
                <div className={styles.projectTech}>
                  {p.tech.map((t) => (
                    <span key={t} className={styles.techPill}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>05 / Education</span>
            <h2 className={styles.sectionTitle}>Academic Background</h2>
          </div>
          <div className={styles.eduCard}>
            <div className={styles.eduIcon}>🎓</div>
            <div className={styles.eduInfo}>
              <h3 className={styles.eduDegree}>
                Bachelor of Technology — Computer Science & Engineering
              </h3>
              <p className={styles.eduSchool}>
                Heritage Institute of Technology, Kolkata, India
              </p>
              <p className={styles.eduMeta}>
                2016 – 2019 &nbsp;·&nbsp; CGPA: 8.03 / 10
              </p>
            </div>
            <div className={styles.eduCgpa}>
              8.03<span>/10</span>
            </div>
          </div>
          <div className={styles.achievementsGrid}>
            <h3 className={styles.achieveTitle}>Key Achievements</h3>
            {[
              "🏆 Best Project Award & GEM Award — Emirates NBD (2025)",
              "⚡ Promoted to Team Lead within 6 months at PropertyLoop",
              "📉 Reduced production issues by 76% through event-driven architecture overhaul",
              "🚀 Improved search performance by 65%+ — page load from 3s to under 1s",
              "👥 Built & scaled platforms serving 10,000+ enterprise users",
            ].map((a) => (
              <div key={a} className={styles.achieveItem}>
                {a}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className={styles.section}>
        <div className={styles.sectionInner}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>06 / Contact</span>
            <h2 className={styles.sectionTitle}>Let's Work Together</h2>
            <p className={styles.sectionSub}>
              Open to senior engineering roles in the UAE and globally (remote).
            </p>
          </div>

          <div className={styles.contactGrid}>
            {/* HIRE ME */}
            <div className={styles.hireCard}>
              <h3 className={styles.hireTitle}>Hire Me</h3>
              <p className={styles.hireDesc}>
                I'm selectively exploring my next opportunity. If you're
                building something ambitious, I'd love to hear about it.
              </p>
              <div className={styles.contactLinks}>
                <a
                  href="mailto:dsaikat378@gmail.com"
                  className={styles.contactLink}
                >
                  <span>✉</span> dsaikat378@gmail.com
                </a>
                <a href="tel:+9710585482190" className={styles.contactLink}>
                  <span>☎</span> +971 0585482190 (UAE)
                </a>
                <a href="tel:+918981380649" className={styles.contactLink}>
                  <span>☎</span> +91 8981380649 (India)
                </a>
                <a
                  href="https://linkedin.com/in/iamsaikat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  <span>in</span> linkedin.com/in/iamsaikat
                </a>
              </div>
              <a
                href="/Saikat_Dey_Resume.pdf"
                download
                className={styles.downloadBtn}
              >
                ⬇ Download Resume (PDF)
              </a>
            </div>

            {/* CHAT WITH ME */}
            <div className={styles.chatCard}>
              <h3 className={styles.chatTitle}>
                Chat with Me <span className={styles.aiBadge}>AI</span>
              </h3>
              <p className={styles.chatDesc}>
                Ask anything about my experience, skills, or availability.
              </p>
              <div className={styles.chatLog}>
                {chatLog.length === 0 && (
                  <div className={styles.chatEmpty}>
                    👋 Hi! Ask me anything about Saikat's experience, tech
                    stack, or availability.
                  </div>
                )}
                {chatLog.map((m, i) => (
                  <div
                    key={i}
                    className={`${styles.chatBubble} ${m.role === "user" ? styles.chatUser : styles.chatBot}`}
                  >
                    {m.text}
                  </div>
                ))}
                {chatLoading && (
                  <div className={`${styles.chatBubble} ${styles.chatBot}`}>
                    Typing...
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              <div className={styles.chatInput}>
                <input
                  value={chatMsg}
                  onChange={(e) => setChatMsg(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendChat()}
                  placeholder="Ask about my skills, experience..."
                  className={styles.chatField}
                />
                <button
                  onClick={sendChat}
                  disabled={chatLoading}
                  className={styles.chatSend}
                >
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <p>© 2025 Saikat Dey · Built with Next.js · Dubai, UAE</p>
        <p className={styles.footerSub}>
          Senior Software Engineer · React · Node.js · TypeScript · NestJS ·
          Full Stack Development
        </p>
      </footer>
    </div>
  );
}
