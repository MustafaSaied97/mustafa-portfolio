import type { ProjectId } from './types';
function AstcArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-one artwork-astc-demo"
      data-project="astc"
      aria-label="Explore One ASTC ERP demo screenshots"
    >
      <div className="cezma-preview">
        <div className="cezma-browser-bar" aria-hidden="true">
          <span>
            <i />
            <i />
            <i />
          </span>
          <b>ONE ASTC / ERP</b>
          <small>DEMO DATA</small>
        </div>
        <img
          src="/assets/one-astc/home-en.webp"
          alt="One ASTC English workspace with fictional demo records"
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="artwork-caption">
        ENTERPRISE ERP / FICTIONAL DEMO DATA
      </span>
      <span className="view-project">
        View 9 screens <b>+</b>
      </span>
    </button>
  );
}
function SamhArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-samh"
      data-project="samh"
      aria-label="Explore Samh project"
    >
      <div className="property-map" aria-hidden="true">
        <svg viewBox="0 0 500 430">
          <g stroke="#b2b6a0" strokeWidth={25} fill="none">
            <path d="M-10 350 500 40M60 0 390 440M-20 100 510 300M430-10 230 450" />
          </g>
          <g stroke="#dfddca" strokeWidth={16} fill="none">
            <path d="M-10 350 500 40M60 0 390 440M-20 100 510 300M430-10 230 450" />
          </g>
          <path
            d="m280 80 130 110-70 145-160-90Z"
            fill="#344b3230"
            stroke="#46623c"
            strokeDasharray={5}
          />
        </svg>
        <div className="property-card">
          <span className="property-logo">
            Samh <b>سمح</b>
          </span>
          <h4>
            Find your
            <br />
            <em>somewhere.</em>
          </h4>
          <div className="property-search">
            Riyadh, Saudi Arabia <span>⌕</span>
          </div>
          <div className="property-chips">
            <span>Buy</span>
            <span>Rent</span>
            <span>Property type</span>
          </div>
        </div>
        <span className="price-tag tag-one">SAR 1.2M</span>
        <span className="price-tag tag-two">SAR 850K</span>
      </div>
      <span className="artwork-caption">REAL ESTATE / INTERFACE STUDY</span>
      <span className="view-project">
        View project <b>+</b>
      </span>
    </button>
  );
}
function CezmaArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-commerce artwork-cezma"
      data-project="cezma"
      aria-label="Explore Cezma project and real website screenshots"
    >
      <div className="cezma-preview">
        <div className="cezma-browser-bar" aria-hidden="true">
          <span>
            <i />
            <i />
            <i />
          </span>
          <b>cezma.com</b>
          <small>LIVE WEBSITE</small>
        </div>
        <img
          src="/assets/cezma/storefront.webp"
          alt="Cezma Arabic marketplace homepage with product categories and advertising banner"
          width={1873}
          height={930}
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="artwork-caption">CEZMA / REAL WEBSITE SCREENSHOTS</span>
      <span className="view-project">
        View 4 screenshots <b>+</b>
      </span>
    </button>
  );
}
function CorporateArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-corporate"
      data-project="corporate"
      aria-label="Explore ASTC corporate website"
    >
      <div className="corporate-preview" aria-hidden="true">
        <div className="corporate-nav">
          <b>ASTC ✳︎</b>
          <span>Solutions &nbsp; Our story</span>
        </div>
        <h4>
          Ideas that
          <br />
          move the
          <br />
          <em>world.</em>
        </h4>
        <div className="corporate-sun" />
        <span className="corporate-sub">SCIENCE. TECHNOLOGY. POSSIBILITY.</span>
      </div>
      <span className="artwork-caption">CORPORATE / INTERFACE STUDY</span>
      <span className="view-project">
        View project <b>+</b>
      </span>
    </button>
  );
}
function YoulearntArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-learning artwork-youlearnt"
      data-project="youlearnt"
      aria-label="Explore YouLearnt project and real website screenshots"
    >
      <div className="cezma-preview youlearnt-preview">
        <div className="cezma-browser-bar" aria-hidden="true">
          <span>
            <i />
            <i />
            <i />
          </span>
          <b>youlearnt.com</b>
          <small>LIVE WEBSITE</small>
        </div>
        <img
          src="/assets/youlearnt/homepage.webp"
          alt="YouLearnt homepage introducing its online learning platform and tutor search"
          width={1896}
          height={919}
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="artwork-caption">
        YOULEARNT / REAL WEBSITE SCREENSHOTS
      </span>
      <span className="view-project">
        View 3 screenshots <b>+</b>
      </span>
    </button>
  );
}
function MarketArtwork({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      className="artwork artwork-market"
      data-project="market"
      aria-label="Explore Market BFF project"
    >
      <div className="builder-art" aria-hidden="true">
        <div className="builder-tools">
          <b>m.</b>
          <span>+</span>
          <span>▦</span>
          <span>◈</span>
          <span>◌</span>
        </div>
        <div className="builder-page">
          <span>YOUR BRAND. YOUR RULES.</span>
          <h4>
            A storefront.
            <br />
            <em>A point of view.</em>
          </h4>
          <div className="builder-blocks">
            <i />
            <i />
            <i />
          </div>
          <div className="builder-selection" />
        </div>
        <div className="builder-float">
          Make it yours.<span>Design without limits</span>
        </div>
      </div>
      <span className="artwork-caption">
        STOREFRONT BUILDER / INTERFACE STUDY
      </span>
      <span className="view-project">
        View project <b>+</b>
      </span>
    </button>
  );
}
const artworkById = {
  astc: AstcArtwork,
  samh: SamhArtwork,
  cezma: CezmaArtwork,
  corporate: CorporateArtwork,
  youlearnt: YoulearntArtwork,
  market: MarketArtwork,
};
export function ProjectArtwork({
  id,
  onOpen,
}: {
  id: ProjectId;
  onOpen: () => void;
}) {
  const Artwork = artworkById[id];
  return <Artwork onOpen={onOpen} />;
}
