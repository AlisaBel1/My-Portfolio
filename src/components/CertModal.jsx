import { useEffect, useRef } from 'react';
import './CertModal.css';

export default function CertModal({ cert, onClose }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-box"
        role="dialog"
        aria-modal="true"
        aria-label={cert.label}
        onClick={e => e.stopPropagation()}
      >
        <button ref={closeRef} className="modal-close" onClick={onClose} aria-label="Close" data-hover>
          <span aria-hidden="true">✕</span>
        </button>

        <div className="modal-header mono">
          <span className="modal-tag">certificate</span>
        </div>

        <div className="modal-img-wrap">
          <img src={cert.image} alt={`${cert.label} certificate`} className="modal-img" />
        </div>

        <div className="modal-footer">
          <h3 className="serif modal-title">{cert.label}</h3>
          {cert.issuer && <p className="mono modal-issuer">{cert.issuer}</p>}
          {cert.pdf && (
            <a href={encodeURI(cert.pdf)} target="_blank" rel="noopener noreferrer" className="mono modal-pdf" data-hover>
              Open original PDF ↗
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
