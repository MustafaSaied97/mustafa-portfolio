import { CopyEmail } from '../ui/CopyEmail';
export function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-sky" aria-hidden="true">
        <i />
        <i />
        <i />
        <span>✦</span>
      </div>
      <div className="shell">
        <div className="contact-top reveal">
          <span className="small-label">
            THE NEXT CHAPTER HASN’T BEEN WRITTEN.
          </span>
          <span className="location">ALEXANDRIA, EGYPT</span>
        </div>
        <h2 className="reveal">
          Let’s make
          <br />
          something <em>matter.</em>
        </h2>
        <div className="contact-main reveal">
          <a href="mailto:mustafasaied749@gmail.com" className="email">
            mustafasaied749@gmail.com
          </a>
          <CopyEmail />
        </div>
        <div className="contact-links reveal">
          <a
            href="https://github.com/MustafaSaied97"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/mustafa-saied-b11418238/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="tel:+201063750126">+20 106 375 0126</a>
          <a href="/assets/Mustafa-Saied-CV.pdf" download>
            Résumé
          </a>
        </div>
        <div className="contact-signoff reveal">
          <span className="signature">Mustafa Saied</span>
          <p>
            MADE WITH LOGIC.
            <br />
            FINISHED WITH FEELING.
          </p>
        </div>
      </div>
    </section>
  );
}
