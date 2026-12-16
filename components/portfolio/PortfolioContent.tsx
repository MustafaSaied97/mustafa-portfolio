export function PortfolioContent() {
  return (
    <>
      <a className="skip" href="#main">
        {'Skip to content'}
      </a>
      <div className="progress" aria-hidden="true"></div>
      <div className="ambient ambient-a" aria-hidden="true"></div>
      <header className="header">
        <a className="brand" href="#home" aria-label="Mustafa Saied home">
          {'m'}
          <span className="brand-dot">{'.'}</span>
          <span className="brand-name">{'MUSTAFA SAIED'}</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#work">{'Work'}</a>
          <a href="#about">{'About'}</a>
          <a href="#experience">{'Experience'}</a>
        </nav>
        <div className="header-actions">
          <button
            className="motion-toggle"
            aria-pressed="true"
            title="Toggle animation"
          >
            <span className="motion-icon" aria-hidden="true">
              {'◌'}
            </span>
            <span className="motion-label">{'Motion on'}</span>
          </button>
          <a className="header-contact" href="#contact">
            {'Let’s talk'}
            <span className="mini-cross" aria-hidden="true">
              {'+'}
            </span>
          </a>
          <button
            className="menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-nav"
            aria-label="Open navigation"
          >
            <span></span>
            <span></span>
          </button>
        </div>
      </header>
      <nav
        id="mobile-nav"
        className="mobile-nav"
        aria-label="Mobile navigation"
        hidden={true}
      >
        <a href="#work">{'Work'}</a>
        <a href="#about">{'About'}</a>
        <a href="#experience">{'Experience'}</a>
        <a href="#contact">{'Contact'}</a>
      </nav>
      {'\n'}
      <main id="main">
        <section id="home" className="film-scroll" aria-label="Mustafa’s story">
          <div className="film-stage">
            <div className="film-atmosphere" aria-hidden="true"></div>
            <div className="film-grid" aria-hidden="true"></div>
            <div className="film-ghost" aria-hidden="true">
              {'CREATE'}
            </div>
            <div className="film-topline">
              <span>{'MUSTAFA SAIED / AN ENGINEER’S STORY'}</span>
              <a href="#work">
                {'Skip to selected work '}
                <span>{'+'}</span>
              </a>
            </div>
            <div className="film-object">
              <div className="scene-wrap">
                <div
                  className="scene"
                  tabIndex={0}
                  role="img"
                  aria-label="Interactive three-dimensional neural brain with glowing signals contained inside its neural pathways. Move your pointer or use the arrow keys to explore."
                >
                  <div className="scene-grid" aria-hidden="true"></div>
                  <div className="scene-glow" aria-hidden="true"></div>
                  <div
                    className="sculpture neural-brain-shell"
                    aria-hidden="true"
                  >
                    <svg
                      className="brain-fallback"
                      viewBox="0 0 500 440"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <radialGradient id="brain-halo">
                          <stop stopColor="#95da7b" stopOpacity=".16"></stop>
                          <stop
                            offset="1"
                            stopColor="#95da7b"
                            stopOpacity="0"
                          ></stop>
                        </radialGradient>
                      </defs>
                      <ellipse
                        cx="250"
                        cy="215"
                        rx="245"
                        ry="210"
                        fill="url(#brain-halo)"
                      ></ellipse>
                      <g stroke="#b8ec9d" strokeWidth="1.5">
                        <path d="M242 330C210 359 158 342 143 318C103 315 80 288 86 257C53 222 66 185 92 170C83 127 120 92 151 95C173 57 222 67 242 94Z"></path>
                        <path d="M258 330C290 359 342 342 357 318C397 315 420 288 414 257C447 222 434 185 408 170C417 127 380 92 349 95C327 57 278 67 258 94Z"></path>
                        <path d="M242 112C184 86 185 135 143 125S111 177 168 159S228 150 233 191S176 202 141 190S98 215 130 234S184 214 217 244S172 287 137 267S133 311 189 309S221 285 242 309M258 112C316 86 315 135 357 125S389 177 332 159S272 150 267 191S324 202 359 190S402 215 370 234S316 214 283 244S328 287 363 267S367 311 311 309S279 285 258 309"></path>
                        <path d="M242 330L244 373L260 385L268 335"></path>
                      </g>
                      <g stroke="#7bcdb1" opacity=".4">
                        <path d="M10 120L120 210L224 150L356 245L490 170M0 310L140 260L250 215L340 135L500 85M30 380L185 300L320 290L480 365"></path>
                      </g>
                    </svg>
                    <canvas id="neural-brain"></canvas>
                  </div>
                  <div className="scene-coordinate" aria-hidden="true">
                    <span>
                      {'X '}
                      <b id="coord-x">{'−18'}</b>
                      {'°'}
                    </span>
                    <span>
                      {'Y '}
                      <b id="coord-y">{'−28'}</b>
                      {'°'}
                    </span>
                  </div>
                  <div className="scene-label">
                    {'INTERACTIVE EXPLORATION '}
                    <span className="tiny-plus">{'+'}</span>
                    <small>{'Move to discover another perspective'}</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="film-copy-track">
              {'\n'}
              <article
                className="film-chapter chapter-intro is-current"
                data-chapter="0"
              >
                <span className="eyebrow accent">
                  {'SOFTWARE ENGINEER · EGYPT'}
                </span>
                <h1>
                  {'I turn complexity'}
                  <br />
                  {'into '}
                  <em>{'clarity.'}</em>
                </h1>
                <p>
                  {'I’m Mustafa Saied.'}
                  <br />
                  {'Engineering thoughtful software. Building with purpose.'}
                </p>
                <div className="film-start">
                  <span className="scroll-mouse" aria-hidden="true"></span>
                  <span>{'SCROLL TO PLAY MY STORY'}</span>
                </div>
                <a
                  className="film-cv"
                  href="assets/Mustafa-Saied-CV.pdf"
                  download={true}
                >
                  {'Download my CV '}
                  <span>{'+'}</span>
                </a>
              </article>
              {'\n'}
              <article
                className="film-chapter chapter-origin"
                data-chapter="1"
                aria-hidden="true"
                inert={true}
              >
                <span className="eyebrow accent">
                  {'IT STARTED WITH A QUESTION'}
                </span>
                <h2>
                  {'How do the'}
                  <br />
                  <em>{'pieces connect?'}</em>
                </h2>
                <p>
                  {
                    'Engineering taught me to see how systems connect. I bring that thinking to software that solves real problems.'
                  }
                </p>
                <div className="film-detail">
                  <strong>{'Alexandria University'}</strong>
                  <span>{'B.Sc. Engineering · 2016–2021'}</span>
                </div>
              </article>
              {'\n'}
              <article
                className="film-chapter chapter-craft"
                data-chapter="2"
                aria-hidden="true"
                inert={true}
              >
                <span className="eyebrow accent">{'BENEATH THE SURFACE'}</span>
                <h2>
                  {'Great interfaces.'}
                  <br />
                  <em>{'Stronger foundations.'}</em>
                </h2>
                <p>
                  {
                    'I break complex products into clear, reusable systems—so the next feature has a place to belong.'
                  }
                </p>
              </article>
              {'\n'}
              <article
                className="film-chapter chapter-impact"
                data-chapter="3"
                aria-hidden="true"
                inert={true}
              >
                <span className="eyebrow accent">
                  {'BUILT FOR REAL PEOPLE'}
                </span>
                <h2>
                  {'From a single'}
                  <br />
                  {'interaction.'}
                  <br />
                  <em>{'To an entire platform.'}</em>
                </h2>
                <p>
                  {
                    'Enterprise operations at ASTC. Property experiences at Samh. Commerce and learning platforms. Different challenges. The same attention to detail.'
                  }
                </p>
                <div className="film-detail">
                  <strong>{'Ownership beyond the interface.'}</strong>
                  <span>
                    {'Architecture · Mentoring · Production delivery'}
                  </span>
                </div>
              </article>
              {'\n'}
              <article
                className="film-chapter chapter-next"
                data-chapter="4"
                aria-hidden="true"
                inert={true}
              >
                <span className="eyebrow accent">
                  {'THE STORY CONTINUES IN THE WORK'}
                </span>
                <h2>
                  {'Less friction.'}
                  <br />
                  {'More '}
                  <em>{'possibility.'}</em>
                </h2>
                <p>
                  {'Thoughtful code becomes something people can use.'}
                  <br />
                  {'Here’s what that looks like.'}
                </p>
                <a className="button button-primary" href="#work">
                  {'Explore selected work '}
                  <span className="button-mark">{'+'}</span>
                </a>
              </article>
              {'\n'}
            </div>
            <div className="film-annotation" aria-hidden="true">
              <span className="annotation-title">{'THE CONNECTED MIND'}</span>
              <span className="annotation-sub">
                {'Thought in motion. Signals within.'}
              </span>
              <i></i>
            </div>
          </div>
        </section>
        {'\n'}
        <section className="section-shell work-section" id="work">
          <div className="section-heading reveal">
            <div>
              <span className="eyebrow accent">{'SELECTED WORK'}</span>
              <h2>
                {'Built for the'}
                <br />
                <em>{'real world.'}</em>
              </h2>
            </div>
            <p>
              {'Complex products. Clear experiences.'}
              <br />
              {'A selection of platforms I’ve helped shape.'}
            </p>
          </div>
          {'\n'}
          <article className="work-card reveal" data-tilt={true}>
            <div className="project-visual erp-visual">
              <div className="visual-grid" aria-hidden="true"></div>
              <div className="project-window" aria-hidden="true">
                <div className="window-bar">
                  <div className="window-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <span>{'one.astc / workspace'}</span>
                  <span>{'⌘ K'}</span>
                </div>
                <div className="erp-layout">
                  <aside>
                    <b>
                      {'ONE'}
                      <span>{'.'}</span>
                    </b>
                    <div className="mock-nav active">{'▦   Overview'}</div>
                    <div className="mock-nav">{'◈   Fleet'}</div>
                    <div className="mock-nav">{'◎   People'}</div>
                    <div className="mock-nav">{'▤   Compliance'}</div>
                    <div className="mock-nav">{'◇   Procurement'}</div>
                    <div className="aside-foot">{'ASTC WORKSPACE'}</div>
                  </aside>
                  <div className="erp-main">
                    <div className="mock-top">
                      <div>
                        <small>{'YOUR WORKSPACE, CONNECTED'}</small>
                        <h3>{'Operations overview'}</h3>
                      </div>
                      <span className="mock-avatar">{'MS'}</span>
                    </div>
                    <div className="mini-stats">
                      <div>
                        <span>{'Fleet status'}</span>
                        <b>{'Connected'}</b>
                        <i>{'Live visibility'}</i>
                      </div>
                      <div>
                        <span>{'Compliance'}</span>
                        <b>{'Organized'}</b>
                        <i>{'One workspace'}</i>
                      </div>
                      <div>
                        <span>{'Your people'}</span>
                        <b>{'In sync'}</b>
                        <i>{'Clear workflows'}</i>
                      </div>
                    </div>
                    <div className="mock-chart">
                      <div className="chart-title">
                        {'Fleet activity '}
                        <span>{'This week'}</span>
                      </div>
                      <svg viewBox="0 0 400 110" preserveAspectRatio="none">
                        <defs>
                          <linearGradient
                            id="chartfill"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop stopColor="#b6f36c" stopOpacity=".3"></stop>
                            <stop
                              offset="1"
                              stopColor="#b6f36c"
                              stopOpacity="0"
                            ></stop>
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 90 Q25 92 50 72T100 65T150 45T200 62T250 30T300 38T350 15T400 10V110H0Z"
                          fill="url(#chartfill)"
                        ></path>
                        <path
                          d="M0 90 Q25 92 50 72T100 65T150 45T200 62T250 30T300 38T350 15T400 10"
                          fill="none"
                          stroke="#b6f36c"
                          strokeWidth="2"
                        ></path>
                      </svg>
                    </div>
                    <div className="mock-table">
                      <span>{'RECENT ACTIVITY'}</span>
                      <div>
                        <b>{'Vehicle registration'}</b>
                        <span className="mock-pill">{'Tracked'}</span>
                      </div>
                      <div>
                        <b>{'Employee request'}</b>
                        <span className="mock-pill neutral">{'In review'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <span className="visual-note">
                {'INTERFACE STUDY / ILLUSTRATIVE PREVIEW'}
              </span>
            </div>
            <div className="project-info">
              <div>
                <span className="project-category">
                  {'ENTERPRISE ERP · ASTC'}
                </span>
                <h3>
                  {'One platform.'}
                  <br />
                  {'Every moving part.'}
                </h3>
                <p>
                  {
                    'Leading front-end development of an enterprise dashboard connecting fleet, HR, compliance, and operational workflows.'
                  }
                </p>
                <ul className="project-points">
                  <li>{'Modular, maintainable architecture'}</li>
                  <li>{'Real-time maps & bilingual interfaces'}</li>
                  <li>{'Reliable delivery from development to production'}</li>
                </ul>
              </div>
              <button className="project-open" data-project="astc">
                {'Explore my contribution '}
                <span aria-hidden="true">{'+'}</span>
              </button>
            </div>
          </article>
          {'\n'}
          <div className="work-pair">
            <article className="small-project reveal" data-tilt={true}>
              <div className="project-visual samh-visual">
                <div className="map-art" aria-hidden="true">
                  <svg viewBox="0 0 500 320">
                    <g fill="none" stroke="#cad0c1" strokeWidth="19">
                      <path d="M-30 270 170 150 530 30M40-20 190 140 310 340M-20 30 220 100 510 200M340-20 270 130 430 340"></path>
                    </g>
                    <g fill="none" stroke="#f8f8f1" strokeWidth="12">
                      <path d="M-30 270 170 150 530 30M40-20 190 140 310 340M-20 30 220 100 510 200M340-20 270 130 430 340"></path>
                    </g>
                    <path
                      d="M220 85 335 130 290 245 155 210Z"
                      fill="#285d4440"
                      stroke="#37674a"
                      strokeWidth="2"
                      strokeDasharray="5 4"
                    ></path>
                  </svg>
                  <span className="map-price price-a">{'SAR 1.2M'}</span>
                  <span className="map-price price-b">{'SAR 850K'}</span>
                  <span className="map-price price-c">{'SAR 2.1M'}</span>
                  <div className="map-panel">
                    <b>
                      {'Samh'}
                      <span>{'سمح'}</span>
                    </b>
                    <small>{'A clearer way to find your place.'}</small>
                    <div className="map-search">
                      {'Riyadh '}
                      <span>{'⌕'}</span>
                    </div>
                    <div className="map-filters">
                      <span>{'Buy'}</span>
                      <span>{'Rent'}</span>
                      <span>{'Property type'}</span>
                    </div>
                  </div>
                </div>
                <span className="visual-note">
                  {'INTERFACE STUDY / ILLUSTRATIVE PREVIEW'}
                </span>
              </div>
              <div className="small-info">
                <span className="project-category">{'REAL ESTATE · SAMH'}</span>
                <h3>{'Property, without the friction.'}</h3>
                <p>
                  {
                    'Map-based discovery, secure identity, payments, and hospitality workflows brought into one connected experience.'
                  }
                </p>
                <div className="project-bottom">
                  <button
                    className="round-button"
                    data-project="samh"
                    aria-label="Explore Samh contribution"
                  >
                    {'+'}
                  </button>
                </div>
              </div>
            </article>
            {'\n'}
            <article className="small-project reveal" data-tilt={true}>
              <div className="project-visual corporate-visual">
                <div className="corporate-art" aria-hidden="true">
                  <div className="corporate-nav">
                    <b>
                      {'ASTC'}
                      <span>{'✳'}</span>
                    </b>
                    <span>{'Solutions   About   Contact'}</span>
                  </div>
                  <div className="corporate-body">
                    <small>{'SCIENCE MEETS POSSIBILITY'}</small>
                    <h3>
                      {'Ideas with'}
                      <br />
                      <em>{'real impact.'}</em>
                    </h3>
                    <span className="corporate-chip">
                      {'Explore our world'}
                    </span>
                  </div>
                  <div className="corporate-orb">
                    <div></div>
                  </div>
                </div>
                <span className="visual-note">
                  {'INTERFACE STUDY / ILLUSTRATIVE PREVIEW'}
                </span>
              </div>
              <div className="small-info">
                <span className="project-category">
                  {'CORPORATE WEB · ASTC'}
                </span>
                <h3>{'A digital face for innovation.'}</h3>
                <p>
                  {
                    'A responsive Arabic / English website connected to an internal CMS, with a scalable component architecture.'
                  }
                </p>
                <div className="project-bottom">
                  <button
                    className="round-button"
                    data-project="corporate"
                    aria-label="Explore ASTC website contribution"
                  >
                    {'+'}
                  </button>
                </div>
              </div>
            </article>
          </div>
          {'\n'}
          <div className="more-work reveal">
            <span>{'MORE SELECTED WORK'}</span>
            <p>
              {
                'E-commerce ecosystems. E-learning platforms. Custom storefronts.'
              }
            </p>
            <button className="plain-button" data-project="commerce">
              {'More project experience '}
              <span>{'+'}</span>
            </button>
          </div>
        </section>
        {'\n'}
        <section className="about-section" id="about">
          <div className="section-shell about-grid">
            <div className="about-left reveal">
              <span className="eyebrow accent">
                {'THE PERSON BEHIND THE PIXELS'}
              </span>
              <h2>
                {'An engineer’s mind.'}
                <br />
                {'A craftsman’s'}
                <br />
                <em>{'attention.'}</em>
              </h2>
              <div className="identity-art" aria-hidden="true">
                <span className="identity-outline">{'MS'}</span>
                <span className="identity-caption">{'LOGIC × CREATIVITY'}</span>
                <div className="identity-ring"></div>
              </div>
            </div>
            <div className="about-right reveal">
              <p className="large-copy">
                {'I care about what happens'}
                <br />
                <em>{'beneath the surface.'}</em>
              </p>
              <p>
                {
                  'My background is in engineering. I bring systems thinking to software: understanding how the pieces connect, making complexity manageable, and building things that last.'
                }
              </p>
              <p>
                {
                  'From enterprise ERP to real estate and commerce, I’ve taken ownership of front ends, restructured codebases, delivered production features, and helped teams ship with confidence.'
                }
              </p>
              <div className="principles">
                <div>
                  <span>{'Architecture'}</span>
                  <p>
                    {
                      'Modular foundations that make the next feature easier to build.'
                    }
                  </p>
                </div>
                <div>
                  <span>{'Experience'}</span>
                  <p>
                    {
                      'Responsive, bilingual interfaces with every interaction considered.'
                    }
                  </p>
                </div>
                <div>
                  <span>{'Ownership'}</span>
                  <p>
                    {
                      'From code reviews and mentoring to production stability and delivery.'
                    }
                  </p>
                </div>
              </div>
              <div className="education">
                <svg
                  width="27"
                  height="27"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  fill="none"
                  strokeWidth="1.3"
                  aria-hidden="true"
                >
                  <path d="m2 8 10-5 10 5-10 5L2 8Zm4 2v7c4 3 8 3 12 0v-7M22 8v9"></path>
                </svg>
                <div>
                  <strong>{'B.Sc. in Engineering'}</strong>
                  <span>{'Alexandria University · 2016–2021'}</span>
                  <small>{'Engineering'}</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        {'\n\n'}
        <section className="section-shell experience-section" id="experience">
          <div className="section-heading reveal">
            <div>
              <span className="eyebrow accent">{'EXPERIENCE'}</span>
              <h2>
                {'Every chapter.'}
                <br />
                <em>{'A stronger foundation.'}</em>
              </h2>
            </div>
            <a
              className="button button-ghost"
              href="assets/Mustafa-Saied-CV.pdf"
              target="_blank"
              rel="noopener"
            >
              {'Read full CV '}
              <span aria-hidden="true">{'+'}</span>
            </a>
          </div>
          <div className="timeline">
            <article className="job reveal">
              <div className="job-time">
                {'SEP 2025 — PRESENT'}
                <span className="current-label">{'CURRENT'}</span>
              </div>
              <div className="job-content">
                <h3>{'ASTC'}</h3>
                <h4>
                  {'Senior Front-End Developer '}
                  <span>{'Remote · Full-time'}</span>
                </h4>
                <p>
                  {
                    'Leading an enterprise ERP front end across Fleet, HR, and Compliance. Building modular systems, interactive maps, a corporate content experience, and a reliable production pipeline.'
                  }
                </p>
              </div>
              <span className="job-symbol" aria-hidden="true">
                {'✳'}
              </span>
            </article>
            <article className="job reveal">
              <div className="job-time">{'SEP 2024 — SEP 2025'}</div>
              <div className="job-content">
                <h3>{'Samh'}</h3>
                <h4>
                  {'Senior Front-End Developer '}
                  <span>{'Full-time'}</span>
                </h4>
                <p>
                  {
                    'Owned the front end after Phase 1. Refactored the architecture, stabilized authentication and payments, delivered map-based property search and hospitality features, and mentored developers.'
                  }
                </p>
              </div>
              <span className="job-symbol" aria-hidden="true">
                {'◈'}
              </span>
            </article>
            <article className="job reveal">
              <div className="job-time">{'MAY 2024 — SEP 2024'}</div>
              <div className="job-content">
                <h3>{'YouLearnt'}</h3>
                <h4>
                  {'Front-End Developer '}
                  <span>{'Part-time'}</span>
                </h4>
                <p>
                  {
                    'Developed a multilingual learning experience, improving SEO, platform stability, video streaming, and notifications while coordinating Agile delivery.'
                  }
                </p>
              </div>
              <span className="job-symbol" aria-hidden="true">
                {'◎'}
              </span>
            </article>
            <article className="job reveal">
              <div className="job-time">{'APR 2023 — SEP 2024'}</div>
              <div className="job-content">
                <h3>{'Hmaserv'}</h3>
                <h4>
                  {'Front-End Developer '}
                  <span>{'Full-time'}</span>
                </h4>
                <p>
                  {
                    'Built and maintained commerce and content platforms. Contributed to Cezma, Market BFF, Fekraprint, and multiple production applications.'
                  }
                </p>
              </div>
              <span className="job-symbol" aria-hidden="true">
                {'▦'}
              </span>
            </article>
            <article className="job reveal">
              <div className="job-time">{'DEC 2022 — MAY 2023'}</div>
              <div className="job-content">
                <h3>{'Freelance'}</h3>
                <h4>{'Front-End Developer'}</h4>
                <p>
                  {
                    'Collaborated on scalable, interactive, cross-browser web projects with a focus on usability, quality, and reliable delivery.'
                  }
                </p>
              </div>
              <span className="job-symbol" aria-hidden="true">
                {'⌁'}
              </span>
            </article>
          </div>
        </section>
        {'\n'}
        <section className="contact-section" id="contact">
          <div className="contact-orbit" aria-hidden="true"></div>
          <div className="section-shell">
            <div className="contact-top reveal">
              <span className="eyebrow">{'HAVE SOMETHING IN MIND?'}</span>
              <span>{'LET’S MAKE IT HAPPEN.'}</span>
            </div>
            <h2 className="contact-title reveal">
              {'Let’s build'}
              <br />
              <em>{'something'}</em>
              {' that'}
              <br />
              {'makes a difference'}
              <span>{'.'}</span>
            </h2>
            <div className="contact-bottom reveal">
              <a className="email-link" href="mailto:mustafasaied749@gmail.com">
                {'mustafasaied749@gmail.com'}
              </a>
              <button className="copy-email" aria-label="Copy email address">
                {'Copy email '}
                <span aria-hidden="true">{'▣'}</span>
              </button>
              <span
                className="copy-status"
                role="status"
                aria-live="polite"
              ></span>
            </div>
            <div className="contact-links reveal">
              <a
                href="https://github.com/MustafaSaied97"
                target="_blank"
                rel="noopener noreferrer"
              >
                {'GitHub'}
              </a>
              <a
                href="https://www.linkedin.com/in/mustafa-saied-b11418238/"
                target="_blank"
                rel="noopener noreferrer"
              >
                {'LinkedIn'}
              </a>
              <a href="tel:+201063750126">{'+20 106 375 0126'}</a>
              <a href="assets/Mustafa-Saied-CV.pdf" download={true}>
                {'Download CV'}
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="section-shell footer">
        <a className="brand" href="#home">
          {'m'}
          <span className="brand-dot">{'.'}</span>
        </a>
        <span>
          {'© '}
          <span id="year">{'2026'}</span>
          {' Mustafa Saied'}
        </span>
        <span>{'Engineered with intention.'}</span>
        <a href="#home">
          {'Back to top '}
          <span aria-hidden="true">{'+'}</span>
        </a>
      </footer>
      {'\n'}
      <dialog id="project-dialog" aria-labelledby="dialog-title">
        <button className="dialog-close" aria-label="Close project details">
          {'×'}
        </button>
        <span className="eyebrow accent" id="dialog-category"></span>
        <h2 id="dialog-title"></h2>
        <p id="dialog-intro"></p>
        <h3>{'My contribution'}</h3>
        <ul id="dialog-points"></ul>
        <a
          id="dialog-link"
          className="button button-primary"
          target="_blank"
          rel="noopener noreferrer"
        >
          {'Visit website'}
        </a>
      </dialog>
    </>
  );
}
