export function ManifestoSection() {
  return (
    <section className="manifesto">
      <div className="shell">
        <span className="small-label">A PORTFOLIO. A POINT OF VIEW.</span>
        <p className="manifesto-copy reveal">
          A good interface works.
          <br />A <em>great one</em> makes you
          <br />
          <span>feel something.</span>
        </p>
        <div className="manifesto-bottom reveal">
          <span className="asterisk" aria-hidden="true">
            ✳︎
          </span>
          <p>
            I’m a senior front-end engineer building at the intersection of
            logic and intuition. I care equally about what people see, what they
            feel, and the code that makes it possible.
          </p>
          <a className="text-link" href="#about">
            Meet the engineer <span>+</span>
          </a>
        </div>
      </div>
    </section>
  );
}
