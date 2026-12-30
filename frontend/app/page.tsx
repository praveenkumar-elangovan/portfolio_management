import { Suspense } from "react";
import "./portfolio.css";

type Project = {
  id: number;
  title: string;
  description: string;
  tech: string | null;
  github_url: string | null;
  live_url: string | null;
};

const skillGroups = [
  { title: "Frontend", items: ["React", "Next.js", "JavaScript", "HTML", "CSS", "Tailwind CSS"] },
  { title: "Backend", items: ["Node.js", "Express.js", "Python", "Flask", "Django REST", "JWT"] },
  { title: "Database", items: ["MongoDB", "MySQL"] },
  { title: "Tools", items: ["Git & GitHub", "Postman", "Vercel", "Railway"] },
];

const education = [
  { title: "Python Developer Intern", place: "KGiSL Institute of Technology, Saravanampatti, Coimbatore", note: "Currently doing" },
  { title: "MERN Stack Training", place: "Zenshin Technologies, Thirunagar, Madurai", note: "Completed" },
  { title: "B.Com", place: "Mannar Thirumalai Naicker College, Pasumalai, Madurai", note: "69%" },
  { title: "Secondary School", place: "Govt Model Higher Secondary School, P. Ammapatti, Madurai", note: "85%" },
];

async function getProjects(): Promise<Project[] | null> {
  const url = `${process.env.API_URL}/api/projects`;

  try {
    const res = await fetch(url, { cache: "no-store" });
    const type = res.headers.get("content-type");

    if (!res.ok || !type?.includes("application/json")) {
      console.error("API problem:", url, res.status);
      return null;
    }

    return await res.json();
  } catch (error) {
    console.error("API problem:", url, error);
    return null;
  }
}

async function ProjectList() {
  const projects = await getProjects();

  if (!projects) {
    return <p>Projects could not be loaded.</p>;
  }

  return (
    <div className="pf-grid">
      {projects.map((p) => (
        <div key={p.id} className="pf-card">
          <h3>{p.title}</h3>
          <p className="pf-desc">{p.description}</p>
          <div className="pf-tags">
            {p.tech?.split(",").map((t) => (
              <span key={t} className="pf-tag">{t.trim()}</span>
            ))}
          </div>
          <div className="pf-card-links">
            {p.github_url && (
              <a href={p.github_url} target="_blank" rel="noopener noreferrer" className="pf-link">GitHub →</a>
            )}
            {p.live_url && (
              <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="pf-link">Live Demo →</a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="pf-page">
      <header className="pf-header">
        <nav className="pf-nav">
          <a href="#home" className="pf-logo">Praveenkumar E<span>.</span></a>
          <div className="pf-menu">
            <a href="#about" className="pf-link">About</a>
            <a href="#experience" className="pf-link">Experience</a>
            <a href="#skills" className="pf-link">Skills</a>
            <a href="#projects" className="pf-link">Projects</a>
            <a href="#contact" className="pf-link">Contact</a>
          </div>
        </nav>
      </header>

      <main className="pf-main">
        <section id="home" className="pf-hero">
          <div className="pf-avatar">PE</div>
          <div>
            <span className="pf-badge">Open to work</span>
            <h1 className="pf-title">Praveenkumar E</h1>
            <p className="pf-role">MERN Stack Developer | Python Developer Intern</p>
            <div className="pf-actions">
              <a href="/Praveenkumar_Resume.pdf" download className="pf-btn pf-btn-primary">Download Resume</a>
              <a href="https://github.com/praveenkumar-elangovan" target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-outline">GitHub</a>
              <a href="https://www.linkedin.com/in/praveenkumarelangovanpke/" target="_blank" rel="noopener noreferrer" className="pf-btn pf-btn-outline">LinkedIn</a>
            </div>
          </div>
        </section>

        <section id="about" className="pf-section">
          <h2 className="pf-section-title">About</h2>
          <p className="pf-about">
            I studied commerce, but I fell in love with building things on the web.
            After my B.Com in Madurai, I trained in the MERN stack and started
            working as a Python developer intern in Coimbatore. Now I build full-stack
            apps like an e-commerce store, a job tracker and an attendance system with
            login roles. My commerce background helps me understand how real
            businesses work, and I use that when I design software.
          </p>
        </section>

        <section id="experience" className="pf-section">
          <h2 className="pf-section-title">Experience &amp; Education</h2>
          <div className="pf-timeline">
            {education.map((e) => (
              <div key={e.title} className="pf-item">
                <span className="pf-dot" />
                <h3>{e.title}</h3>
                <p>{e.place}</p>
                {e.note && <p className="pf-note">{e.note}</p>}
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="pf-section">
          <h2 className="pf-section-title">Skills</h2>
          <div className="pf-grid">
            {skillGroups.map((g) => (
              <div key={g.title} className="pf-card">
                <h3>{g.title}</h3>
                <div className="pf-tags">
                  {g.items.map((s) => (
                    <span key={s} className="pf-chip">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="pf-section">
          <h2 className="pf-section-title">Projects</h2>
          <Suspense fallback={<p>Loading projects...</p>}>
            <ProjectList />
          </Suspense>
        </section>

        <section id="contact" className="pf-section">
          <h2 className="pf-section-title">Contact</h2>
          <div className="pf-grid">
            <a href="mailto:praveen2206005@gmail.com" className="pf-card">
              <p className="pf-contact-label">Email</p>
              <p className="pf-contact-value">praveen2206005@gmail.com</p>
            </a>
            <a href="tel:+919025348593" className="pf-card">
              <p className="pf-contact-label">Phone</p>
              <p className="pf-contact-value">9025348593</p>
            </a>
            <a href="https://www.linkedin.com/in/praveenkumarelangovanpke/" target="_blank" rel="noopener noreferrer" className="pf-card">
              <p className="pf-contact-label">LinkedIn</p>
              <p className="pf-contact-value">praveenkumarelangovanpke</p>
            </a>
            <a href="https://github.com/praveenkumar-elangovan" target="_blank" rel="noopener noreferrer" className="pf-card">
              <p className="pf-contact-label">GitHub</p>
              <p className="pf-contact-value">praveenkumar-elangovan</p>
            </a>
          </div>
        </section>
      </main>

      <footer className="pf-footer">
        © 2026 Praveenkumar E. Built with Next.js, Flask and MySQL.
      </footer>
    </div>
  );
}