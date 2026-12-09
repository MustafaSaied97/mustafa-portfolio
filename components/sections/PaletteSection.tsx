export function PaletteSection() {
  return (
    <section className="palette-section">
      <div className="shell">
        <div className="palette-heading reveal">
          <span className="small-label">THE TOOLS ARE THE PALETTE.</span>
          <h2>
            The intention
            <br />
            is the <em>art.</em>
          </h2>
          <p>
            A considered toolkit.
            <br />
            Chosen for the problem, used with purpose.
          </p>
        </div>
        <div className="toolkit">
          <div className="tool-group reveal">
            <span className="paint-swatch swatch-blue" />
            <h3>Build the foundation.</h3>
            <p>
              Vue 3 · Nuxt · TypeScript
              <br />
              React · Next.js · Pinia · Redux Toolkit
            </p>
          </div>
          <div className="tool-group reveal">
            <span className="paint-swatch swatch-gold" />
            <h3>Shape the experience.</h3>
            <p>
              Tailwind CSS · Responsive UI
              <br />
              Arabic / English · Maps · REST APIs · SEO
            </p>
          </div>
          <div className="tool-group reveal">
            <span className="paint-swatch swatch-coral" />
            <h3>Carry it through.</h3>
            <p>
              Jenkins · Docker · Git · Unit testing
              <br />
              Code reviews · Mentoring · Agile delivery
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
