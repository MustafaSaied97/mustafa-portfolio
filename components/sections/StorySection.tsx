export function StorySection() {
  return (
    <section
      className="story"
      id="home"
      aria-label="An introduction to Mustafa"
    >
      <div className="story-stage">
        <div className="scene-fallback" aria-hidden="true">
          <div className="fallback-orbit" />
          <div className="fallback-orbit second" />
          <div className="fallback-star">✳︎</div>
        </div>
        <canvas
          id="world"
          aria-label="Interactive painted three-dimensional sculpture"
          role="img"
        />
        <div className="scene-vignette" aria-hidden="true" />
        <div className="story-top">
          <span>
            ALEXANDRIA, EGYPT <b>—</b> OPEN TO POSSIBILITY
          </span>
          <a href="/assets/Mustafa-Saied-CV.pdf" download>
            Download résumé <span>+</span>
          </a>
        </div>
        <div className="story-content">
          <article className="story-panel active" data-chapter={0}>
            <div className="eyebrow">
              MUSTAFA SAIED / SENIOR FRONT-END ENGINEER
            </div>
            <h1>
              <span className="title-line">Code with</span>
              <em>feeling.</em>
            </h1>
            <p className="hero-description">
              Engineering is the foundation.
              <br />
              Imagination is the difference.
            </p>
            <div className="intro-foot">
              <span className="signature">Mustafa Saied</span>
              <span className="tiny-note">
                A LITTLE ART.
                <br />A LOT OF ENGINEERING.
              </span>
            </div>
          </article>
          <article className="story-panel origin-panel" data-chapter={1}>
            <div className="eyebrow">BEFORE THE INTERFACE, THE CURIOSITY.</div>
            <h2>
              A mind for systems.
              <br />
              <em>An eye for possibility.</em>
            </h2>
            <p>
              I started in mechanical engineering.
              <br />
              Now I shape digital experiences—with the same curiosity about how
              every moving part connects.
            </p>
            <span className="story-meta">
              ALEXANDRIA UNIVERSITY · B.SC. ENGINEERING
            </span>
          </article>
          <article className="story-panel craft-panel" data-chapter={2}>
            <div className="eyebrow">
              BEAUTIFUL ON THE SURFACE. THOUGHTFUL UNDERNEATH.
            </div>
            <h2>
              Every detail.
              <br />
              <em>By design.</em>
            </h2>
            <p>
              From a precise interaction to a modular Nuxt architecture, I build
              products that feel effortless—and foundations that can grow.
            </p>
            <div className="story-tags">
              <span>Vue &amp; Nuxt</span>
              <span>TypeScript</span>
              <span>Creative engineering</span>
            </div>
            <a className="text-link" href="#work">
              See the work <span>+</span>
            </a>
          </article>
        </div>
        <div className="sculpture-note">
          <span className="note-line" />
          <span id="sculpture-title">A THOUGHT, TAKING SHAPE</span>
          <small>Move your pointer. Change your perspective.</small>
        </div>
        <div className="story-bottom">
          <div className="scroll-cue">
            <span className="scroll-line" aria-hidden="true" /> SCROLL TO WANDER
          </div>
          <div className="chapter-track" aria-label="Story chapters">
            <button data-story-jump={0} aria-current="step">
              <i />
              <span>The spark</span>
            </button>
            <button data-story-jump={1}>
              <i />
              <span>The perspective</span>
            </button>
            <button data-story-jump={2}>
              <i />
              <span>The craft</span>
            </button>
          </div>
          <span className="story-position" aria-hidden="true">
            00 — 100
          </span>
        </div>
      </div>
    </section>
  );
}
