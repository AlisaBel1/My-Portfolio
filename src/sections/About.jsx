import { useState } from 'react';
import CertModal from '../components/CertModal';
import './About.css';

// image = preview shown in the modal, pdf = original file
const certs = [
  {
    label: 'IBM — Ethical Security with Linux',
    issuer: 'IBM · Coursera',
    image: '/certs/specialization-ibm-ethical-hacking.webp',
    pdf: '/certs/Specialization IBM Ethical Hacking.pdf',
  },
  {
    label: 'IBM — Machine Learning with Python',
    issuer: 'IBM · Coursera',
    image: '/certs/coursera-machine-learning-with-python.webp',
    pdf: '/certs/Coursera Machine learning with Python.pdf',
  },
  {
    label: 'IBM — Deep Learning · Keras & TensorFlow',
    issuer: 'IBM · Coursera',
    image: '/certs/coursera-deep-learning-with-keras-and-tensorflow.webp',
    pdf: '/certs/Coursera Deep Learning with Keras and Tensorflow.pdf',
  },
  {
    label: 'Blockchain Security Professional (CBSP) exam prep',
    issuer: 'Skill-Up EdTech · Coursera · Aug 2025',
    image: '/certs/certified-blockchain-security-prof-cbsp.webp',
    pdf: '/certs/Certified Blockchain Security Prof (CBSP).pdf',
  },
  {
    label: 'JPMorgan Chase — Software Engineering Job Simulation',
    issuer: 'Forage · Dec 2025 · Kafka, H2, REST APIs',
    image: '/certs/forage-jpmorgan-software-engineering.webp',
    pdf: '/certs/intern JP Morgan .pdf',
  },
  {
    label: 'Mastercard — Cybersecurity Job Simulation',
    issuer: 'Forage · Dec 2025 · phishing simulation',
    image: '/certs/forage-mastercard-cybersecurity.webp',
    pdf: '/certs/intern Mastercard.pdf',
  },
];

const langs = [
  { lang: 'English', level: 'C1', note: 'IELTS certified' },
  { lang: 'Ukrainian', level: 'Native', note: '' },
  { lang: 'German', level: 'B2', note: '' },
  { lang: 'Lithuanian', level: 'B1', note: '' },
  { lang: 'Spanish', level: 'A1', note: '' },
];

export default function About() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="about" className="about">
      <div className="about-inner">

        <div className="section-label mono">
          <span>01</span> — about me
        </div>

        <div className="about-grid">
          <div className="about-text">
            <h2 className="serif about-heading">
              About<br />
              <em>me</em>
            </h2>
            <p>
              I build web apps with React and I understand what runs underneath them.
              I'm a 4th-year Informatics Systems student at Vytautas Magnus University
              and I've just finished a QA internship at <strong>Teltonika Networks</strong>,
              testing industrial IoT hardware: VLANs, routing, firewalls, Modbus TCP,
              MQTT and SNMP.
            </p>
            <p>
              I work empirically. I reproduce the bug, capture the packets and
              prove the fix before I call it done. Security is part of how I build:
              I've cleaned up a hacked production WordPress site for a client and
              practise on TryHackMe labs with Metasploit and Aircrack-ng.
            </p>
        
            <div className="about-langs">
              {langs.map(l => (
                <div key={l.lang} className="lang-item">
                  <span className="lang-name">{l.lang}</span>
                  <span className="mono lang-level">{l.level}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="about-certs">
            <h3 className="mono about-certs-title">// certifications — click to view</h3>
            <ul>
              {certs.map((c) => (
                <li key={c.label}>
                  <button
                    type="button"
                    className="cert-item cert-clickable"
                    onClick={() => setSelected(c)}
                    data-hover
                  >
                    <span className="cert-dot" />
                    <span className="cert-text">{c.label}</span>
                    <span className="cert-view mono">view ↗</span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="about-edu">
              <span className="mono about-edu-label">education</span>
              <p className="about-edu-degree serif">Bachelor of Informatics Systems</p>
              <p className="mono about-edu-school">Vytautas Magnus University · 2023–2027</p>
            </div>
          </div>
        </div>
      </div>

      {selected && (
        <CertModal cert={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
