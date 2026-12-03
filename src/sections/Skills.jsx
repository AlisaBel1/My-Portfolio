import './Skills.css';

// Only what I can defend in an interview. Core first.
const techGroups = [
  {
    title: 'Core — daily use',
    items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Node.js', 'REST APIs', 'Git'],
  },
  {
    title: 'Also worked with',
    items: ['Python', 'Java', 'MySQL', 'Firebase', 'MongoDB', 'Next.js', 'Tailwind CSS', 'Three.js', 'Docker', 'Vercel'],
  },
  {
    title: 'Networking',
    items: ['Linux', 'TCP/IP', 'VLAN', 'Routing & Firewalls', 'MQTT', 'Modbus TCP', 'SNMP'],
  },
  {
    title: 'Testing & Security',
    items: ['Postman', 'Wireshark', 'Metasploit', 'TryHackMe', 'WordPress malware cleanup'],
  },
];

const focus = [
  { label: 'Building', text: 'Full-stack web apps with React, TypeScript and Node.js' },
  { label: 'Testing', text: 'API and network testing from a Teltonika lab internship' },
  { label: 'Securing', text: 'Hardening and cleaning up real client sites' },
];

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="skills-inner">
        <div className="section-label mono">
          <span>02</span> — tech skills
        </div>

        <div className="skills-grid">
          <div className="skills-left">
            <h2 className="serif skills-heading">
              My<br /><em>stack</em>
            </h2>

            <ul className="skill-focus">
              {focus.map(f => (
                <li key={f.label} className="skill-focus-row">
                  <span className="mono skill-focus-label">{f.label}</span>
                  <span className="skill-focus-text">{f.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="skills-right">
            {techGroups.map(g => (
              <div key={g.title} className="tech-group">
                <h3 className="mono tech-group-title">{g.title}</h3>
                <div className="tech-tags">
                  {g.items.map(item => (
                    <span key={item} className="tech-tag">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
