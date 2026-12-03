import './Projects.css';

const projects = [
  {
    num: '01',
    title: 'TrackFlow Logistics OS',
    desc: 'Logistics dashboard: create orders with form validation, track shipments, browse order history and export analytics to CSV. Settings persist in localStorage. Frontend-only demo with mock data; a Node.js + PostgreSQL backend is next.',
    tags: ['React', 'JavaScript', 'Vite', 'CSS', 'Vercel'],
    live: 'https://track-flow-logistics-os.vercel.app',
    github: 'https://github.com/AlisaBel1/TrackFlow-Logistics-OS',
    accent: 'var(--accent)',
  },
  {
    num: '02',
    title: 'Career Tracker',
    desc: 'Dashboard for tracking job applications, interview stages and career goals in one place.',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Vite', 'Vercel'],
    live: 'https://career-tracker-zeta.vercel.app', 
    github: 'https://github.com/AlisaBel1/CareerTracker',
    accent: 'var(--accent2)',
  },
];

const experience = [
  {
    period: 'Oct 2026 — now',
    company: 'Regrasa',
    role: 'Freelance Web Developer',
    desc: 'Building the website for a custom-manufacturing company.',
    tags: ['WordPress', 'HTML', 'CSS', 'PHP', 'Client work'],
  },
  {
    period: 'Aug 2026 — Oct 2026',
    company: 'Teltonika Networks',
    role: 'QA IoT Engineer Intern',
    desc: 'Tested industrial IoT routers and gateways in the Teltonika lab. Configured routing, VLANs and firewalls on real hardware, debugged traffic in Linux, tested device APIs with Postman and validated Modbus TCP, MQTT and SNMP.',
    tags: ['Linux', 'TCP/IP', 'VLAN', 'Routing', 'Firewalls', 'Postman', 'Industrial Protocols'],
    certificate: '/certs/teltonika-certificate.pdf',
  },
  {
    period: 'May 2025',
    company: '811 Dental Service',
    role: 'Network & IT Specialist',
    desc: 'Configured office network for a dental clinic. Set up shared file system, managed static IPs, created network drive mappings, improved overall system performance.',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="projects-inner">
        <div className="section-label mono">
          <span>03</span> — projects & experience
        </div>

        <h2 className="serif projects-heading">
          Selected<br /><em>work</em>
        </h2>

        <div className="project-list">
          {projects.map(p => (
            <div key={p.num} className="project-card">
              <div className="project-num mono" style={{ color: p.accent }}>{p.num}</div>
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <div className="project-tags">
                  {p.tags.map(t => (
                    <span key={t} className="project-tag mono">{t}</span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a
                  href={p.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn-live"
                  data-hover
                >
                  Live ↗
                </a>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn-gh"
                  data-hover
                >
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Experience */}
        <div className="exp-block">
          <h3 className="mono exp-title">// experience</h3>
          <div className="exp-list">
            {experience.map(e => (
              <div key={`${e.company}-${e.period}`} className="exp-item">
                <div className="exp-left">
                  <span className="mono exp-period">{e.period}</span>
                </div>
                <div className="exp-right">
                  <div className="exp-header">
                    <span className="exp-company">{e.company}</span>
                    <span className="mono exp-role">{e.role}</span>
                    {e.certificate && (
                      <a
                        href={e.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="exp-cert"
                        data-hover
                      >
                        View Certificate ↗
                      </a>
                    )}
                  </div>
                  <p className="exp-desc">{e.desc}</p>
                  {e.tags && (
                    <div className="exp-tags">
                      {e.tags.map(t => (
                        <span key={t} className="project-tag mono">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
