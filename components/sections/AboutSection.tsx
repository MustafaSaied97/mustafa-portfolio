export function AboutSection() {
  return (
    <section className="about-section" id="about">
      <div className="shell">
        <div className="about-intro">
          <div className="reveal">
            <span className="small-label">BEHIND THE WORK</span>
            <h2>
              An engineer’s eye.
              <br />
              An artist’s <em>instinct.</em>
            </h2>
          </div>
          <div className="about-copy reveal">
            <p>
              I’m Mustafa, a front-end engineer based in Alexandria, Egypt. I
              bring an engineering mindset to creative challenges—and a creative
              eye to engineering problems.
            </p>
            <p>
              I’ve owned front ends after launch, restructured growing
              codebases, delivered complex product workflows, and helped other
              developers find their rhythm.
            </p>
            <p>
              My toolkit changes. The intention stays the same: build something
              clear, considered, and worth using.
            </p>
            <a
              className="text-link"
              href="/assets/Mustafa-Saied-CV.pdf"
              download
            >
              Download my résumé <span>+</span>
            </a>
          </div>
        </div>
        <div className="journey">
          <div className="journey-title reveal">
            <span className="small-label">THE JOURNEY SO FAR</span>
            <p>
              Every chapter
              <br />
              leaves a <em>mark.</em>
            </p>
            <div className="drawn-flower" aria-hidden="true">
              ✳︎
            </div>
          </div>
          <div className="timeline">
            <details className="experience reveal" open>
              <summary>
                <span className="experience-date">2025 — PRESENT</span>
                <span>
                  <strong>ASTC</strong>
                  <small>Senior Front-End Developer · Remote</small>
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                Developing a bilingual Nuxt 4 ERP across HR, procurement, CRM,
                inventory, fleet, finance, documents, tasks, and vendor
                operations. Reusable domain modules, typed API services,
                permission-driven workflows, and Docker deployment.
              </p>
            </details>
            <details className="experience reveal">
              <summary>
                <span className="experience-date">2024 — 2025</span>
                <span>
                  <strong>Samh</strong>
                  <small>Senior Front-End Developer</small>
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                Took ownership after Phase 1. Refactored the architecture,
                stabilized Nafath and Moyasar flows, built advanced map search
                and hospitality features, and mentored developers.
              </p>
            </details>
            <details className="experience reveal">
              <summary>
                <span className="experience-date">MAY — SEP 2024</span>
                <span>
                  <strong>YouLearnt</strong>
                  <small>Front-End Developer · Part-time</small>
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                Developed a multilingual Nuxt learning platform, improving
                performance, video streaming, notifications, and SEO while
                coordinating Agile delivery.
              </p>
            </details>
            <details className="experience reveal">
              <summary>
                <span className="experience-date">2023 — 2024</span>
                <span>
                  <strong>Hmaserv</strong>
                  <small>Front-End Developer</small>
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                Built and maintained commerce and content platforms, including
                Cezma, Market BFF, and Fekraprint, across Vue, Nuxt, React, and
                Next.js.
              </p>
            </details>
            <details className="experience reveal">
              <summary>
                <span className="experience-date">2022 — 2023</span>
                <span>
                  <strong>Freelance</strong>
                  <small>Front-End Developer</small>
                </span>
                <i aria-hidden="true">+</i>
              </summary>
              <p>
                Collaborated on scalable, interactive, cross-browser projects
                using React, Next.js, Tailwind CSS, and GitFlow.
              </p>
            </details>
            <div className="education reveal">
              <span className="education-icon">✳︎</span>
              <p>
                <strong>B.Sc. in Engineering</strong>
                <span>Alexandria University · 2016–2021</span>
                <small>Mechanical Engineering &amp; Digital Technologies</small>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
