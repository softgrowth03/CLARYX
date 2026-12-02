import React, { useEffect, useId, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Search,
  Plus,
  Minus,
  Eye,
  Layers3,
  ScanLine,
  ShieldCheck,
  Aperture,
  Download,
  Check,
  Play,
  ChevronLeft,
  ChevronRight,
  Video,
  Image as ImageIcon,
  Gem,
  Feather,
  Users,
  FileText,
  Handshake,
  Headphones
} from 'lucide-react';
import { materials, designs, glossary, manufacturingSteps, visionConditions } from './data.js';
import ManufacturingPage from './ManufacturingPage.jsx';
import VisionProblemsPage from './VisionProblemsPage.jsx';
import EyeConditionDiagram from './EyeConditionDiagram.jsx';

const image = (id, w = 1200) =>
  id.startsWith('/') || id.startsWith('http')
    ? id
    : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

const heroSlides = [
  {
    src: image('photo-1447968954315-3f0c44f7313c', 1800),
    eyebrow: 'OPTICAL TECHNOLOGY, CONSIDERED',
    kicker: 'See beyond the surface.',
    title: 'Clarity is',
    em: 'engineered.',
    copy: 'Advanced lens materials, prescription geometry, and precision coatings for clearer vision and everyday comfort.'
  },
  {
    src: image('photo-1483412468200-72182dbbc544', 1800),
    eyebrow: '02 / MATERIAL SCIENCE',
    kicker: 'Choose the right foundation.',
    title: 'Materials that',
    em: 'fit daily life.',
    copy: 'Compare CR-39, polycarbonate, Trivex, and high-index optical substrates by refractive index, Abbe number, weight, and everyday suitability.'
  },
  {
    src: image('photo-1743842768257-e897326cd11e', 1800),
    eyebrow: '03 / OPTICAL DESIGN',
    kicker: 'Geometry shaped for focus.',
    title: 'Designed around',
    em: 'your vision.',
    copy: 'Understand how single vision, aspheric, occupational, and progressive lens geometries translate a prescription into comfortable viewing zones.'
  },
  {
    src: image('photo-1791334949879-3c7ff56edbe1', 1800),
    eyebrow: '04 / SURFACE COATINGS',
    kicker: 'Protection in every layer.',
    title: 'Coated for',
    em: 'lasting care.',
    copy: 'See how hard coats, anti-reflective multilayers, and hydrophobic/oleophobic topcoats work together to protect lens clarity and cleanability.'
  },
  {
    src: image('photo-1696346304047-18a3202f7b74', 1800),
    eyebrow: '05 / PRESCRIPTION WORKFLOW',
    kicker: 'From lens blank to frame.',
    title: 'Precision at',
    em: 'every step.',
    copy: 'Follow how prescription review, blank selection, surfacing, polishing, coating, edging, and verification turn optical blanks into finished eyewear.'
  },
  {
    src: image('photo-1470526446583-d0fe2363d8cb', 1800),
    eyebrow: '06 / QUALITY VERIFIED',
    kicker: 'Trust built into checks.',
    title: 'Tested before',
    em: 'it reaches you.',
    copy: 'Optical power, progressive markings, surface condition, coating adhesion, and batch traceability form the core of optical quality verification.'
  },
  {
    src: image('photo-1534078477103-9f6a18b3a5e2', 1800),
    eyebrow: '07 / RETAIL NETWORK',
    kicker: 'Closer to every wearer.',
    title: 'Better sight,',
    em: 'within reach.',
    copy: 'Designed to support optical retail partners and eye care professionals with transparent lens education and dependable everyday optics.'
  }
];

function SafeImage({ src, alt, className = '', eager = false }) {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
        <Aperture size={28} aria-hidden="true" />
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

function Logo({ onClick }) {
  return (
    <a className="brand" href="/" onClick={onClick} aria-label="CLARYX — see the world with us">
      <svg className="brand-logo" viewBox="0 0 296 100" role="img" aria-labelledby="claryx-logo-title">
        <title id="claryx-logo-title">CLARYX — see the world with us</title>
        <defs>
          <linearGradient id="claryx-spectrum" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#1458bb" />
            <stop offset="19%" stopColor="#a519a2" />
            <stop offset="34%" stopColor="#ef2929" />
            <stop offset="49%" stopColor="#f5c600" />
            <stop offset="62%" stopColor="#33b957" />
            <stop offset="76%" stopColor="#087ac8" />
            <stop offset="88%" stopColor="#ae25cb" />
            <stop offset="100%" stopColor="#ec3c36" />
          </linearGradient>
        </defs>
        <text x="148" y="61" textAnchor="middle" fill="url(#claryx-spectrum)" fontFamily="Arial, sans-serif" fontSize="65" fontWeight="500" letterSpacing="2">CLARYX</text>
        <text className="brand-tagline" x="148" y="91" textAnchor="middle" fontFamily="Arial, sans-serif" fontSize="20" fontWeight="400" letterSpacing="1.25">see the world with us</text>
      </svg>
    </a>
  );
}

function TypewriterTitle({ title, em, slideKey }) {
  const total = title.length + em.length;
  const isFirstMount = React.useRef(true);
  const [count, setCount] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches ? total : 0
  );

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(total);
      return;
    }
    const startDelay = isFirstMount.current ? 1150 : 0;
    isFirstMount.current = false;
    setCount(0);
    let interval;
    const timer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount(prev => {
          if (prev >= total) {
            window.clearInterval(interval);
            return prev;
          }
          return prev + 1;
        });
      }, 45);
    }, startDelay);
    return () => {
      window.clearTimeout(timer);
      if (interval) window.clearInterval(interval);
    };
  }, [slideKey, total]);

  const typedTitle = title.slice(0, Math.min(count, title.length));
  const typedEm = count > title.length ? em.slice(0, count - title.length) : '';
  const onFirstLine = count <= title.length;

  return (
    <div className="hero-title-stage">
      <div className="hero-title-ghost" aria-hidden="true">
        {title}<br /><span>{em}</span>
      </div>
      <h1 aria-label={`${title} ${em}`}>
        {typedTitle}
        {onFirstLine && <span className="typewriter-cursor" aria-hidden="true" />}
        {!onFirstLine && (
          <>
            <br />
            <em>
              {typedEm}
              <span className="typewriter-cursor" aria-hidden="true" />
            </em>
          </>
        )}
      </h1>
    </div>
  );
}

function IntroAnimation() {
  const [phase, setPhase] = useState(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'done' : 'enter'));

  useEffect(() => {
    const oldOverflow = document.body.style.overflow;
    if (phase === 'done') {
      document.body.style.overflow = oldOverflow === 'hidden' ? '' : oldOverflow;
      return;
    }
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = oldOverflow;
    };
  }, [phase]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const exitTimer = window.setTimeout(() => setPhase('exit'), 1100);
    const finishTimer = window.setTimeout(() => setPhase('done'), 1650);
    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(finishTimer);
    };
  }, []);

  if (phase === 'done') return null;
  return (
    <div className={`intro-splash ${phase === 'exit' ? 'is-exiting' : ''}`} role="status" aria-label="Welcome to CLARYX">
      <div className="splash-content">
        <div className="splash-logo"><Logo /></div>
        <span className="splash-caption">OPTICAL CLARITY, CONSIDERED</span>
        <div className="splash-progress"><i /></div>
      </div>
    </div>
  );
}

function Nav({ currentPage = 'home', onNavigate }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  const links = [
    ['About', '#about'],
    ['Technology', '#technology'],
    ['Materials', '#materials'],
    ['Lens design', '#designs'],
    ['Coatings', '#coatings'],
    ['Manufacturing', '#manufacturing'],
    ['Quality', '#quality'],
    ['Partners', '#retail-partners'],
    ['Knowledge', '#knowledge']
  ];

  useEffect(() => {
    const sectionIds = ['about', 'technology', 'materials', 'designs', 'coatings', 'manufacturing', 'quality', 'retail-partners', 'knowledge'];
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (currentPage === 'manufacturing') {
        setActiveId('manufacturing');
        return;
      }
      if (window.scrollY < 120) {
        setActiveId('');
        return;
      }
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [currentPage]);

  const handleLinkClick = (event, url) => {
    setOpen(false);
    if (!onNavigate) return;
    if (url === '/manufacturing') {
      event.preventDefault();
      onNavigate('manufacturing', 0);
      return;
    }
    if (currentPage !== 'home') {
      event.preventDefault();
      onNavigate('home', url);
    }
  };

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}${open ? ' is-menu-open' : ''}`}>
      <nav className="nav shell" aria-label="Primary navigation">
        <div className="nav-brand-group">
          <Logo
            onClick={event => {
              setOpen(false);
              if (onNavigate) {
                event.preventDefault();
                onNavigate('home', '#home');
              }
            }}
          />
        </div>
        <div id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, url]) => {
            const id = url.slice(1);
            const isActive =
              (currentPage === 'manufacturing' && id === 'manufacturing') ||
              (currentPage === 'home' && activeId === id);
            return (
              <a
                key={label}
                href={url}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
                onClick={event => handleLinkClick(event, url)}
              >
                {label}
              </a>
            );
          })}
          <a
            className="nav-mobile-cta"
            href="#retail-partners"
            onClick={event => handleLinkClick(event, '#retail-partners')}
          >
            Partner Information <ArrowRight size={15} />
          </a>
        </div>
        <div className="nav-actions">
          <a
            className="nav-search-btn"
            href="#materials"
            onClick={event => handleLinkClick(event, '#materials')}
            aria-label="Search lens materials"
          >
            <Search size={17} />
          </a>
          <a
            className="nav-spectrum-cta"
            href="#retail-partners"
            onClick={event => handleLinkClick(event, '#retail-partners')}
          >
            Partner Info <ArrowRight size={15} />
          </a>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={open}
            aria-controls="primary-navigation"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function SectionIntro({ eyebrow, title, copy, action, href = '#materials' }) {
  return (
    <div className="section-intro">
      <div>
        <span className="eyebrow spectrum-eyebrow">{eyebrow}<i className="spectrum-line" aria-hidden="true" /></span>
        <h2>{title}</h2>
        {copy && <p className="intro-subcopy">{copy}</p>}
      </div>
      {action && (
        <div className="intro-side">
          <a className="text-link" href={href}>{action}<ArrowRight size={16} /></a>
        </div>
      )}
    </div>
  );
}

function Footer({ currentPage = 'home', onNavigate }) {
  const handleFooterLink = (event, url) => {
    if (!onNavigate) return;
    if (url === '/manufacturing') {
      event.preventDefault();
      onNavigate('manufacturing', 0);
      return;
    }
    if (url === '/vision-guide') {
      event.preventDefault();
      onNavigate('vision', 0);
      return;
    }
    if (currentPage !== 'home') {
      event.preventDefault();
      onNavigate('home', url);
    }
  };

  return (
    <footer className="footer">
      <div className="shell footer-top">
        <div className="footer-brand-col">
          <div className="footer-brand-row">
            <Logo
              onClick={event => {
                if (onNavigate) {
                  event.preventDefault();
                  onNavigate('home', '#home');
                }
              }}
            />
          </div>
          <p className="footer-copy">
            Precision optics, made clearer. Educational reference for optical lens materials, designs, surface coatings, and verification practices.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <b>Explore</b>
            <a href="#technology" onClick={e => handleFooterLink(e, '#technology')}>Technology</a>
            <a href="#materials" onClick={e => handleFooterLink(e, '#materials')}>Materials</a>
            <a href="#designs" onClick={e => handleFooterLink(e, '#designs')}>Lens design</a>
            <a href="#coatings" onClick={e => handleFooterLink(e, '#coatings')}>Coatings</a>
            <a href="#quality" onClick={e => handleFooterLink(e, '#quality')}>Quality</a>
          </div>
          <div>
            <b>Discover</b>
            <a href="/vision-guide" onClick={e => handleFooterLink(e, '/vision-guide')}>Eye conditions guide</a>
            <a href="/manufacturing" onClick={e => handleFooterLink(e, '/manufacturing')}>Manufacturing process</a>
            <a href="#retail-partners" onClick={e => handleFooterLink(e, '#retail-partners')}>Retail partners</a>
            <a href="#knowledge" onClick={e => handleFooterLink(e, '#knowledge')}>Knowledge centre</a>
            <a href="#about" onClick={e => handleFooterLink(e, '#about')}>About CLARYX</a>
          </div>
          <div>
            <b>Enquiries &amp; Documentation</b>
            <a href="#retail-partners" onClick={e => handleFooterLink(e, '#retail-partners')}>Partner network overview</a>
            <a href="#knowledge" onClick={e => handleFooterLink(e, '#knowledge')}>Technical reference PDFs</a>
            <small className="address-note">Verified business address, contact details, and product datasheets will be published once confirmed.</small>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} CLARYX. See the world with us.</span>
        <span>Technical figures shown are indicative material-category values unless verified in an approved product datasheet.</span>
        <a
          href={
            currentPage === 'manufacturing'
              ? '#manufacturing-page'
              : currentPage === 'vision'
                ? '#vision-guide-page'
                : '#home'
          }
          onClick={event => {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

function LensProfileSvg({ numericIndex, materialId }) {
  const uid = useId().replace(/:/g, '');
  const clamped = Math.min(1.74, Math.max(1.49, numericIndex));
  const t = (clamped - 1.49) / (1.74 - 1.49);

  const cx = 48;
  const cy = 53;
  const ry = +(44 - 5.5 * t).toFixed(2);
  const rx = +(18.5 - 5.2 * t).toFixed(2);
  const halfThick = +(8.4 - 6.1 * t).toFixed(2);
  const tilt = +(-(13.5 - 6.5 * t)).toFixed(2);

  const backCx = +(cx - halfThick).toFixed(2);
  const frontCx = +(cx + halfThick).toFixed(2);
  const midCx = +((backCx + frontCx) / 2).toFixed(2);

  // Full 3D glass disc silhouette (back-left arc -> front-right arc)
  const shellPath = `M ${frontCx} ${cy - ry} L ${backCx} ${cy - ry} A ${rx} ${ry} 0 0 0 ${backCx} ${cy + ry} L ${frontCx} ${cy + ry} A ${rx} ${ry} 0 0 0 ${frontCx} ${cy - ry} Z`;
  // Side bevel wall visible on the left edge between the back and front lens faces
  const bevelBandPath = `M ${frontCx} ${cy - ry} L ${backCx} ${cy - ry} A ${rx} ${ry} 0 0 0 ${backCx} ${cy + ry} L ${frontCx} ${cy + ry} A ${rx} ${ry} 0 0 1 ${frontCx} ${cy - ry} Z`;
  // Polished bevel facet ridge + bright sapphire-ice outer edge arc
  const facetArc = `M ${midCx} ${cy - ry + 0.8} A ${rx} ${ry - 0.8} 0 0 0 ${midCx} ${cy + ry - 0.8}`;
  const outerRimArc = `M ${backCx + 0.7} ${cy - ry + 1.2} A ${rx - 0.4} ${ry - 1.2} 0 0 0 ${backCx + 0.7} ${cy + ry - 1.2}`;

  const isCoolSlate = materialId === 'poly';
  const rimStart = isCoolSlate ? '#6983a3' : '#1f64c4';
  const rimMid = isCoolSlate ? '#b6c7db' : '#6cb2f2';
  const rimEnd = isCoolSlate ? '#4e6682' : '#3574bf';
  const bevelTop = isCoolSlate ? '#8ba2bd' : '#4283d4';
  const bevelBottom = isCoolSlate ? '#9bb0c9' : '#689ee0';

  return (
    <svg className="lens-profile-svg" viewBox="0 0 94 114" aria-hidden="true">
      <defs>
        <radialGradient id={`${uid}-shadow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="rgba(16, 40, 72, 0.22)" />
          <stop offset="55%" stopColor="rgba(16, 40, 72, 0.08)" />
          <stop offset="100%" stopColor="rgba(16, 40, 72, 0)" />
        </radialGradient>
        <linearGradient id={`${uid}-shell`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#d9ebfb" stopOpacity="0.88" />
          <stop offset="48%" stopColor="#f7fbff" stopOpacity="0.96" />
          <stop offset="100%" stopColor="#c4dcf4" stopOpacity="0.86" />
        </linearGradient>
        <linearGradient id={`${uid}-bevel`} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor={bevelTop} stopOpacity="0.9" />
          <stop offset="28%" stopColor="#cce4fb" stopOpacity="0.92" />
          <stop offset="58%" stopColor="#f5faff" stopOpacity="0.86" />
          <stop offset="84%" stopColor={bevelBottom} stopOpacity="0.72" />
          <stop offset="100%" stopColor="#b9cee6" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`${uid}-rim`} x1="0%" y1="4%" x2="25%" y2="96%">
          <stop offset="0%" stopColor={rimStart} />
          <stop offset="46%" stopColor={rimMid} />
          <stop offset="100%" stopColor={rimEnd} />
        </linearGradient>
        <linearGradient id={`${uid}-face`} x1="12%" y1="8%" x2="92%" y2="92%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="42%" stopColor="#edf5fd" stopOpacity="0.62" />
          <stop offset="78%" stopColor="#d1e5fa" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#a7c7ea" stopOpacity="0.72" />
        </linearGradient>
        <linearGradient id={`${uid}-sheen`} x1="0%" y1="0%" x2="100%" y2="80%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
          <stop offset="55%" stopColor="#ffffff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#85b8ec" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${uid}-face-clip`}>
          <ellipse cx={frontCx} cy={cy} rx={Math.max(2, rx - 0.6)} ry={Math.max(4, ry - 0.6)} />
        </clipPath>
      </defs>

      <ellipse cx={cx + 2} cy={cy + ry + 6} rx={+(15 + halfThick * 0.55).toFixed(1)} ry="4.4" fill={`url(#${uid}-shadow)`} />

      <g transform={`rotate(${tilt} ${cx} ${cy})`}>
        <path d={shellPath} fill={`url(#${uid}-shell)`} stroke="#88a8c9" strokeWidth="0.9" />
        <path d={bevelBandPath} fill={`url(#${uid}-bevel)`} />
        <path d={facetArc} fill="none" stroke="rgba(255, 255, 255, 0.85)" strokeWidth="1" />
        <path d={outerRimArc} fill="none" stroke={`url(#${uid}-rim)`} strokeWidth={t > 0.8 ? 1.5 : 2.1} strokeLinecap="round" />

        <ellipse cx={frontCx} cy={cy} rx={rx} ry={ry} fill={`url(#${uid}-face)`} stroke="#9fbcd9" strokeWidth="0.9" />
        <g clipPath={`url(#${uid}-face-clip)`}>
          <ellipse
            cx={frontCx - rx * 0.18}
            cy={cy - ry * 0.16}
            rx={rx * 0.72}
            ry={ry * 0.62}
            fill={`url(#${uid}-sheen)`}
          />
          <path
            d={`M ${frontCx - rx * 0.3} ${cy - ry * 0.78} Q ${frontCx + rx * 0.62} ${cy - ry * 0.2} ${frontCx + rx * 0.36} ${cy + ry * 0.68}`}
            fill="none"
            stroke="rgba(255, 255, 255, 0.72)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </g>
        <ellipse
          cx={frontCx}
          cy={cy}
          rx={Math.max(1.5, rx - 0.9)}
          ry={Math.max(3, ry - 0.9)}
          fill="none"
          stroke="rgba(255, 255, 255, 0.82)"
          strokeWidth="0.7"
        />
      </g>
    </svg>
  );
}

function LensSimulation({ material }) {
  const [rxType, setRxType] = useState('minus');
  const ratio = (1.498 - 1) / Math.max(0.45, material.numericIndex - 1);
  const slimPercent = Math.round((1 - ratio) * 100);
  const edgeThickness = Math.max(8, Math.round(28 * ratio));
  const centerThickness = rxType === 'minus' ? Math.max(5, Math.round(9 * ratio)) : edgeThickness;
  const outerEdge = rxType === 'minus' ? edgeThickness : 7;
  const dispersionSpread = Math.max(2, Math.round((62 - material.numericAbbe) * 0.45));

  const clarityLabel =
    material.numericAbbe >= 50
      ? `Very low dispersion (${material.abbe})`
      : material.numericAbbe >= 39
        ? `Balanced clarity (${material.abbe})`
        : `Higher peripheral dispersion (${material.abbe})`;

  const thicknessLabel =
    slimPercent > 2
      ? `~${slimPercent}% thinner profile vs 1.498`
      : slimPercent < -2
        ? `Slightly thicker vs 1.50 baseline`
        : `Standard baseline thickness`;

  const lensPath =
    rxType === 'minus'
      ? `M ${160 - centerThickness} 50 Q ${160 - outerEdge * 0.35} 110 ${160 - outerEdge} 170 L ${160 + outerEdge} 170 Q ${160 + outerEdge * 0.35} 110 ${160 + centerThickness} 50 Z`
      : `M ${160 - outerEdge} 50 Q ${160 + centerThickness * 0.9} 110 ${160 - outerEdge} 170 L ${160 + outerEdge} 170 Q ${160 + centerThickness * 1.45} 110 ${160 + outerEdge} 50 Z`;

  return (
    <div className="lens-sim">
      <div className="lens-sim-head">
        <span>HOW {material.name.toUpperCase()} BENDS LIGHT</span>
        <div className="lens-rx-toggle" role="group" aria-label="Prescription lens shape">
          <button type="button" className={rxType === 'minus' ? 'is-active' : ''} onClick={() => setRxType('minus')}>
            Myopia (−4.00 D)
          </button>
          <button type="button" className={rxType === 'plus' ? 'is-active' : ''} onClick={() => setRxType('plus')}>
            Hyperopia (+4.00 D)
          </button>
        </div>
      </div>
      <svg className="lens-sim-svg" viewBox="0 0 360 220" role="img" aria-label={`Interactive optical refraction diagram for ${material.name}`}>
        <defs>
          <linearGradient id="lens-sim-glass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(167,214,230,0.68)" />
            <stop offset="50%" stopColor="rgba(232,247,252,0.85)" />
            <stop offset="100%" stopColor="rgba(96,154,186,0.6)" />
          </linearGradient>
        </defs>
        <line x1="16" y1="110" x2="344" y2="110" stroke="rgba(255,255,255,0.22)" strokeDasharray="4 4" />
        <path d={lensPath} fill="url(#lens-sim-glass)" stroke="#b7dde8" strokeWidth="1.6" />
        {[66, 88, 132, 154].map(y => (
          <line key={`in-${y}`} x1="18" y1={y} x2="152" y2={y} stroke="#78c4e8" strokeWidth="1.8" className="sim-ray" />
        ))}
        {rxType === 'minus' ? (
          <>
            <line x1="166" y1="66" x2="338" y2={42 - dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="88" x2="338" y2="76" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="132" x2="338" y2="144" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="154" x2="338" y2={178 + dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="66" x2="338" y2={42 - dispersionSpread * 1.15} stroke="rgba(110,168,255,0.75)" strokeWidth="1.1" />
            <line x1="166" y1="66" x2="338" y2={42 + dispersionSpread * 0.5} stroke="rgba(255,140,105,0.75)" strokeWidth="1.1" />
          </>
        ) : (
          <>
            <line x1="166" y1="66" x2="314" y2={110 - dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="88" x2="314" y2="110" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="132" x2="314" y2="110" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="154" x2="314" y2={110 + dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="66" x2="314" y2={110 - dispersionSpread * 1.15} stroke="rgba(110,168,255,0.75)" strokeWidth="1.1" />
            <line x1="166" y1="66" x2="314" y2={110 + dispersionSpread * 0.5} stroke="rgba(255,140,105,0.75)" strokeWidth="1.1" />
            <circle cx="314" cy="110" r="4" fill="#ffd97d" />
          </>
        )}
        <text x="20" y="24" fill="#c7dae4" fontSize="9" fontWeight="600" letterSpacing="1">INDEX {material.index}</text>
        <text x="235" y="24" fill="#c7dae4" fontSize="9" fontWeight="600" letterSpacing="1">ABBE {material.abbe}</text>
      </svg>
      <div className="lens-sim-metrics">
        <div><span>Profile thickness</span><b>{thicknessLabel}</b></div>
        <div><span>Optical clarity</span><b>{clarityLabel}</b></div>
        <div><span>Material density</span><b>{material.density}</b></div>
      </div>
    </div>
  );
}

function LensDimensionDiagram({ material, compact = false }) {
  const uid = useId().replace(/:/g, '');
  const dims = material.dimensions || {
    blankDia: '65 / 70 / 75 mm',
    centerMin: '1.5 mm',
    edgeMinus4: '4.7 mm',
    edgePlus4: '4.1 mm',
    slimNote: 'Standard comparison'
  };

  const ratio = Math.min(1.06, Math.max(0.58, (1.498 - 1) / Math.max(0.45, material.numericIndex - 1)));
  const edgeHalf = +(22 * ratio).toFixed(1);
  const baseHalf = 22;

  return (
    <div className={compact ? 'lens-dim-thumb' : 'lens-dim-stage'}>
      {!compact && (
        <div className="lens-sim-head">
          <span>{material.name.toUpperCase()} · LENS DIMENSIONS (Ø 70 MM REF.)</span>
          <span className="dim-slim-badge">{dims.slimNote}</span>
        </div>
      )}
      <svg
        className={compact ? 'lens-dim-svg-compact' : 'lens-dim-svg'}
        viewBox="0 0 360 198"
        role="img"
        aria-label={`${material.name} lens diameter, center thickness ${dims.centerMin}, and edge thickness ${dims.edgeMinus4} dimension diagram`}
      >
        <defs>
          <linearGradient id={`${uid}-body`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(167,214,230,0.58)" />
            <stop offset="50%" stopColor="rgba(232,247,252,0.82)" />
            <stop offset="100%" stopColor="rgba(104,166,204,0.55)" />
          </linearGradient>
        </defs>

        {/* Left: Circular Blank Diameter Callout */}
        <line x1="28" y1="24" x2="148" y2="24" stroke="#6bb5ff" strokeWidth="1.2" />
        <line x1="28" y1="18" x2="28" y2="30" stroke="#6bb5ff" strokeWidth="1.2" />
        <line x1="148" y1="18" x2="148" y2="30" stroke="#6bb5ff" strokeWidth="1.2" />
        <text x="88" y="16" textAnchor="middle" fill="#a8d5ff" fontSize="9.5" fontWeight="700">
          Ø {dims.blankDia}
        </text>

        <circle cx="88" cy="108" r="58" fill="rgba(124, 198, 255, 0.08)" stroke="#7cc6ff" strokeWidth="1.4" />
        <circle cx="88" cy="108" r="46" fill="none" stroke="rgba(255,255,255,0.2)" strokeDasharray="3 3" />
        <line x1="88" y1="98" x2="88" y2="118" stroke="#7cc6ff" strokeWidth="1.1" />
        <line x1="78" y1="108" x2="98" y2="108" stroke="#7cc6ff" strokeWidth="1.1" />
        <text x="88" y="182" textAnchor="middle" fill="#9fb9cc" fontSize="9" fontWeight="600">
          UNCUT BLANK PROFILE
        </text>

        {/* Right: Side Cross-Section Caliper & 1.498 Baseline Comparison */}
        <path
          d={`M ${244 - 7} 44 Q ${244 - baseHalf * 0.45} 108 ${244 - baseHalf} 170 L ${244 + baseHalf} 170 Q ${244 + baseHalf * 0.45} 108 ${244 + 7} 44 Z`}
          fill="none"
          stroke="rgba(255,255,255,0.34)"
          strokeWidth="1.2"
          strokeDasharray="4 3"
        />
        <path
          d={`M ${244 - 5.5} 44 Q ${244 - edgeHalf * 0.4} 108 ${244 - edgeHalf} 170 L ${244 + edgeHalf} 170 Q ${244 + edgeHalf * 0.4} 108 ${244 + 5.5} 44 Z`}
          fill={`url(#${uid}-body)`}
          stroke="#9ed8f2"
          strokeWidth="1.6"
        />

        {/* Centre CT Callout */}
        <line x1="238.5" y1="30" x2="249.5" y2="30" stroke="#ffd97d" strokeWidth="1.4" />
        <line x1="238.5" y1="25" x2="238.5" y2="35" stroke="#ffd97d" strokeWidth="1.2" />
        <line x1="249.5" y1="25" x2="249.5" y2="35" stroke="#ffd97d" strokeWidth="1.2" />
        <text x="244" y="18" textAnchor="middle" fill="#ffd97d" fontSize="9.5" fontWeight="700">
          CT {dims.centerMin}
        </text>

        {/* Edge Thickness Callout */}
        <line x1={244 - edgeHalf} y1="181" x2={244 + edgeHalf} y2="181" stroke="#6ee7b7" strokeWidth="1.5" />
        <line x1={244 - edgeHalf} y1="175" x2={244 - edgeHalf} y2="187" stroke="#6ee7b7" strokeWidth="1.2" />
        <line x1={244 + edgeHalf} y1="175" x2={244 + edgeHalf} y2="187" stroke="#6ee7b7" strokeWidth="1.2" />
        <text x="244" y="195" textAnchor="middle" fill="#6ee7b7" fontSize="9.5" fontWeight="700">
          EDGE {dims.edgeMinus4} (−4 D)
        </text>

        <text x="276" y="84" fill="#d8eaf8" fontSize="8.8" fontWeight="700">INDEX {material.index}</text>
        <text x="276" y="100" fill="#89aec9" fontSize="8.5">Dashed: 1.498 ref</text>
      </svg>
      {!compact && (
        <div className="lens-sim-metrics">
          <div><span>Blank diameter</span><b>{dims.blankDia}</b></div>
          <div><span>Min centre (CT)</span><b>{dims.centerMin}</b></div>
          <div><span>Edge (−4 / +4 D)</span><b>{dims.edgeMinus4} / {dims.edgePlus4}</b></div>
        </div>
      )}
    </div>
  );
}

function MaterialDetailModal({ material, onClose, isCompared, onToggleCompare, onPrev, onNext }) {
  const [stageMode, setStageMode] = useState('sim');
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    setActivePhotoIdx(0);
    setVideoFailed(false);
    if (!material.video?.src && stageMode === 'video') {
      setStageMode('sim');
    }
  }, [material.id, material.video, stageMode]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = e => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onPrev, onNext]);

  const activePhoto = material.images?.[activePhotoIdx] || material.images?.[0];

  return (
    <div className="material-modal-backdrop" role="presentation" onClick={onClose}>
      <div
        className="material-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`modal-title-${material.id}`}
        onClick={e => e.stopPropagation()}
      >
        <div className="material-modal-top">
          <div>
            <span className="eyebrow spectrum-eyebrow">{material.family} · INDEX {material.index}<i className="spectrum-line" aria-hidden="true" /></span>
            <h3 id={`modal-title-${material.id}`}>{material.name}</h3>
            <p className="modal-subtitle">{material.tag} — {material.copy}</p>
          </div>
          <div className="modal-top-actions">
            <button type="button" className="modal-nav-btn" onClick={onPrev} aria-label="Previous material">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext} aria-label="Next material">
              <ChevronRight size={18} />
            </button>
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close material details">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="material-modal-grid">
          <div className="material-modal-media">
            <div className="modal-media-tabs" role="tablist" aria-label="Material media view">
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'sim'}
                className={stageMode === 'sim' ? 'is-active' : ''}
                onClick={() => setStageMode('sim')}
              >
                <Eye size={14} /> Lens working
              </button>
              {material.video?.src && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageMode === 'video'}
                  className={stageMode === 'video' ? 'is-active' : ''}
                  onClick={() => setStageMode('video')}
                >
                  <Video size={14} /> Optics video
                </button>
              )}
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'photo'}
                className={stageMode === 'photo' ? 'is-active' : ''}
                onClick={() => setStageMode('photo')}
              >
                <ImageIcon size={14} /> Photos
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stageMode === 'dim'}
                className={stageMode === 'dim' ? 'is-active' : ''}
                onClick={() => setStageMode('dim')}
              >
                <ScanLine size={14} /> Dimensions
              </button>
            </div>

            <div className="modal-media-stage">
              {stageMode === 'sim' && <LensSimulation material={material} />}
              {stageMode === 'dim' && <LensDimensionDiagram material={material} />}
              {stageMode === 'video' && material.video?.src && (
                <div className="modal-video-wrap">
                  {!videoFailed ? (
                    <video
                      key={material.video.src}
                      src={material.video.src}
                      controls
                      muted
                      loop
                      playsInline
                      preload="metadata"
                      onError={() => setVideoFailed(true)}
                    />
                  ) : (
                    <div className="modal-video-fallback">
                      <Play size={26} />
                      <p>Video preview unavailable offline. Switch to the interactive Lens working simulation or Photos view.</p>
                    </div>
                  )}
                  <div className="modal-media-caption">
                    <b>{material.video.title}</b>
                    <span>{material.video.caption}</span>
                  </div>
                </div>
              )}
              {stageMode === 'photo' && activePhoto && (
                <div className="modal-photo-stage">
                  <SafeImage key={activePhoto.id} src={image(activePhoto.id, 1000)} alt={activePhoto.alt} eager />
                  <div className="modal-media-caption">
                    <b>{material.name} reference view</b>
                    <span>{activePhoto.caption}</span>
                  </div>
                </div>
              )}
            </div>

            {material.images?.length > 0 && (
              <div className="modal-gallery-strip" aria-label={`${material.name} images and dimensions`}>
                {material.images.map((imgItem, idx) => (
                  <button
                    type="button"
                    key={imgItem.id + idx}
                    className={`modal-thumb ${stageMode === 'photo' && activePhotoIdx === idx ? 'is-active' : ''}`}
                    onClick={() => {
                      setActivePhotoIdx(idx);
                      setStageMode('photo');
                    }}
                  >
                    <SafeImage src={image(imgItem.id, 500)} alt={imgItem.alt} />
                    <span>{imgItem.caption}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className={`modal-thumb ${stageMode === 'dim' ? 'is-active' : ''}`}
                  onClick={() => setStageMode('dim')}
                >
                  <LensDimensionDiagram material={material} compact />
                  <span>{material.name} dimensions: {material.dimensions?.blankDia} · Edge {material.dimensions?.edgeMinus4}</span>
                </button>
              </div>
            )}
          </div>

          <div className="material-modal-body">
            <div className="modal-spec-strip">
              <div><span>Refractive index</span><b>{material.index}</b></div>
              <div><span>Abbe number</span><b>{material.abbe}</b></div>
              <div><span>Density</span><b>{material.density}</b></div>
              <div><span>Category</span><b>{material.family}</b></div>
            </div>

            <div className="modal-section">
              <h4>Material overview</h4>
              <p>{material.overview}</p>
            </div>

            <div className="modal-section">
              <h4>How {material.name} affects lens working</h4>
              <div className="lens-effects-list">
                <div><b>Thickness &amp; light bending</b><p>{material.lensEffects.thickness}</p></div>
                <div><b>Optical clarity &amp; dispersion</b><p>{material.lensEffects.clarity}</p></div>
                <div><b>Weight &amp; wearing comfort</b><p>{material.lensEffects.weight}</p></div>
                <div><b>Impact &amp; frame compatibility</b><p>{material.lensEffects.impact}</p></div>
                <div><b>UV &amp; coating behaviour</b><p>{material.lensEffects.treatments}</p></div>
              </div>
            </div>

            <div className="modal-fit-grid">
              <div>
                <h5>Best suited for</h5>
                <ul>
                  {material.bestFor.map(item => <li key={item}><Check size={13} /><span>{item}</span></li>)}
                </ul>
              </div>
              <div>
                <h5>Important considerations</h5>
                <ul>
                  {material.watchOuts.map(item => <li key={item}><Minus size={13} /><span>{item}</span></li>)}
                </ul>
              </div>
            </div>

            <div className="modal-footer-bar">
              <button type="button" className={`modal-compare-btn ${isCompared ? 'is-selected' : ''}`} onClick={onToggleCompare}>
                {isCompared ? <><Check size={15} /> Selected in comparison</> : <><Plus size={15} /> Add to comparison</>}
              </button>
              <button type="button" className="modal-done-btn" onClick={onClose}>Done</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MaterialExplorer() {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(['poly', 'trivex']);
  const [activeMaterialId, setActiveMaterialId] = useState(null);

  const visible = materials.filter(m =>
    `${m.name} ${m.index} ${m.abbe} ${m.density} ${m.family} ${m.tag}`.toLowerCase().includes(query.toLowerCase())
  );

  const toggle = id => setSelected(s => (s.includes(id) ? s.filter(x => x !== id) : s.length < 3 ? [...s, id] : s));
  const compared = selected.map(id => materials.find(m => m.id === id)).filter(Boolean);
  const activeMaterial = materials.find(m => m.id === activeMaterialId) || null;
  const activeIdx = activeMaterial ? materials.findIndex(m => m.id === activeMaterial.id) : -1;

  const rows = [
    ['Refractive index', m => m.index],
    ['Abbe number', m => m.abbe],
    ['Density', m => m.density],
    ['Material family', m => m.family],
    ['General profile', m => m.tag]
  ];

  return (
    <>
      <div className="material-tools">
        <label className="search-box">
          <Search size={18} />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search lens materials" aria-label="Search lens materials" />
          <span>⌘ K</span>
        </label>
        <span className="selection-count">{selected.length} / 3 selected · Click any card for full details</span>
      </div>
      <div className="materials-grid">
        {visible.map((m, i) => (
          <article
            className={`material-card ${selected.includes(m.id) ? 'selected' : ''}`}
            key={m.id}
            role="button"
            tabIndex={0}
            aria-label={`Open full details for ${m.name}`}
            onClick={() => setActiveMaterialId(m.id)}
            onKeyDown={e => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveMaterialId(m.id);
              }
            }}
          >
            <div className="mat-top">
              <span className="mat-number">0{i + 1} · {m.tag}</span>
              <button
                type="button"
                className="select-mat"
                onClick={e => {
                  e.stopPropagation();
                  toggle(m.id);
                }}
                aria-label={`${selected.includes(m.id) ? 'Remove' : 'Add'} ${m.name} ${selected.includes(m.id) ? 'from' : 'to'} comparison`}
              >
                {selected.includes(m.id) ? <Check size={16} /> : <Plus size={16} />}
              </button>
            </div>
            <div className="mat-index-row">
              <div className="mat-index-text">
                <strong className="mat-index-num">{m.index}</strong>
                <h3>{m.name}</h3>
              </div>
              <LensProfileSvg numericIndex={m.numericIndex} materialId={m.id} />
            </div>
            <p className="mat-copy">{m.copy}</p>
            <ul className="mat-bullets">
              <li>Abbe {m.abbe} · Density {m.density}</li>
              <li>Blank {m.dimensions?.blankDia} · Edge ~{m.dimensions?.edgeMinus4} (−4 D)</li>
              <li>{m.family}</li>
            </ul>
            <div className="mat-action-hint">
              <span>View full guide &amp; lens working</span>
              <ArrowUpRight size={14} />
            </div>
          </article>
        ))}
      </div>
      {activeMaterial && (
        <MaterialDetailModal
          material={activeMaterial}
          onClose={() => setActiveMaterialId(null)}
          isCompared={selected.includes(activeMaterial.id)}
          onToggleCompare={() => toggle(activeMaterial.id)}
          onPrev={() => setActiveMaterialId(materials[(activeIdx - 1 + materials.length) % materials.length].id)}
          onNext={() => setActiveMaterialId(materials[(activeIdx + 1) % materials.length].id)}
        />
      )}
      <div className="compare-panel">
        <div className="compare-head">
          <div>
            <span className="eyebrow spectrum-eyebrow">MATERIAL COMPARISON<i className="spectrum-line" aria-hidden="true" /></span>
            <h3>Compare optical substrates</h3>
            <p>Select up to three material families above to compare indicative physical and optical properties.</p>
          </div>
          <span className="compare-badge">{compared.length} selected</span>
        </div>
        {compared.length > 0 ? (
          <>
            <div className="table-scroll desktop-compare-table">
              <table className="compare-table">
                <thead>
                  <tr>
                    <th>Property</th>
                    {compared.map(m => (
                      <th key={m.id}>
                        {m.name}
                        <button type="button" className="remove" onClick={() => toggle(m.id)} aria-label={`Remove ${m.name}`}>
                          <X size={13} />
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([label, get]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      {compared.map(m => <td key={m.id}>{get(m)}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mobile-compare-cards">
              {compared.map(m => (
                <article className="mobile-compare-card" key={m.id}>
                  <div className="mobile-compare-card-head">
                    <strong>{m.name}</strong>
                    <button type="button" className="remove-pill" onClick={() => toggle(m.id)} aria-label={`Remove ${m.name}`}>
                      Remove <X size={13} />
                    </button>
                  </div>
                  <dl className="mobile-compare-dl">
                    {rows.map(([label, get]) => (
                      <div key={label}>
                        <dt>{label}</dt>
                        <dd>{get(m)}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </>
        ) : (
          <p className="empty-compare">Add materials above to start a comparison.</p>
        )}
        <p className="disclaimer">
          Indicative material-category properties only. Final lens selection and exact specifications depend on prescription, frame geometry, fitting requirements, supplier datasheets, and professional advice.
        </p>
      </div>
    </>
  );
}

function LensDiagram() {
  return (
    <div className="lens-diagram" aria-label="Illustration of progressive lens viewing zones">
      <div className="lens-outline">
        <span className="zone distance">DISTANCE</span>
        <span className="zone corridor">PROGRESSIVE<br />CORRIDOR</span>
        <span className="zone near">NEAR</span>
        <span className="fitting-cross">+</span>
        <span className="peripheral">Peripheral blur zone</span>
      </div>
      <div className="diagram-labels">
        <span><i className="dot navy" /> Distance zone</span>
        <span><i className="dot blue" /> Intermediate corridor</span>
        <span><i className="dot gold" /> Near zone</span>
      </div>
    </div>
  );
}

function CoatingCardIcon({ index }) {
  const uid = useId().replace(/:/g, '');

  if (index === 0) {
    return (
      <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
        <ellipse cx="32" cy="28" rx="18" ry="22" fill="#e6f2fa" stroke="#5d94c4" strokeWidth="1.5" />
        <line className="coat-stroke-accent" x1="8" y1="22" x2="26" y2="26" stroke="#1b69c7" strokeWidth="1.6" />
        <line x1="8" y1="32" x2="26" y2="30" stroke="#33b957" strokeWidth="1.6" />
        <line x1="48" y1="22" x2="72" y2="16" stroke="#ef2929" strokeWidth="1.5" />
        <line x1="48" y1="28" x2="72" y2="28" stroke="#f5c600" strokeWidth="1.5" />
        <line className="coat-stroke-accent" x1="48" y1="34" x2="72" y2="40" stroke="#1b69c7" strokeWidth="1.5" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
        <line className="coat-stroke-primary" x1="20" y1="44" x2="54" y2="12" stroke="#1f3448" strokeWidth="2.4" strokeLinecap="round" />
        <line className="coat-stroke-secondary" x1="34" y1="44" x2="62" y2="18" stroke="#47637c" strokeWidth="2" strokeLinecap="round" />
        <line className="coat-stroke-muted" x1="16" y1="32" x2="40" y2="10" stroke="#7d95aa" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }
  if (index === 2 || index === 3) {
    return (
      <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
        <path d="M40 10C40 10 30 22 30 29a10 10 0 0 0 20 0c0-7-10-19-10-19Z" fill="#d9eefc" stroke="#2c84c8" strokeWidth="1.6" />
        <path d="M22 22C22 22 17 29 17 33a5 5 0 0 0 10 0c0-4-5-11-5-11Z" fill="#e7f4fd" stroke="#4898d4" strokeWidth="1.4" />
        <path d="M58 24C58 24 53 31 53 35a5 5 0 0 0 10 0c0-4-5-11-5-11Z" fill="#e7f4fd" stroke="#4898d4" strokeWidth="1.4" />
      </svg>
    );
  }
  if (index === 4) {
    return (
      <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-sun-core`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fef08a" />
            <stop offset="65%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#f59e0b" />
          </radialGradient>
        </defs>
        <circle cx="40" cy="28" r="15" fill="rgba(251, 191, 36, 0.2)" />
        <circle cx="40" cy="28" r="9.5" fill={`url(#${uid}-sun-core)`} stroke="#d97706" strokeWidth="1.4" />
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
          <line
            key={deg}
            x1="40"
            y1="14.5"
            x2="40"
            y2={idx % 2 === 0 ? 5.5 : 8.5}
            stroke="#f59e0b"
            strokeWidth={idx % 2 === 0 ? 2 : 1.5}
            strokeLinecap="round"
            transform={`rotate(${deg} 40 28)`}
          />
        ))}
      </svg>
    );
  }
  if (index === 5) {
    return (
      <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
        <rect x="18" y="12" width="44" height="28" rx="4" fill="#e3f1fc" stroke="#2c7ec4" strokeWidth="1.8" />
        <rect x="24" y="17" width="32" height="18" rx="2" fill="#82c4f8" opacity="0.55" />
        <line x1="32" y1="45" x2="48" y2="45" stroke="#2c7ec4" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg className="coat-card-svg" viewBox="0 0 80 56" aria-hidden="true">
      <circle cx="24" cy="28" r="13" fill="#eef4f9" stroke="#7c93a6" strokeWidth="1.4" />
      <circle cx="40" cy="28" r="13" fill="#9fb2c2" stroke="#536b80" strokeWidth="1.4" />
      <circle className="coat-photo-dark" cx="56" cy="28" r="13" fill="#2c3e50" stroke="#182736" strokeWidth="1.4" />
    </svg>
  );
}

function CoatingExplorer() {
  const [selectedIdx, setSelectedIdx] = useState(0);

  const layerStack = [
    { label: 'Hydrophobic / oleophobic topcoat', position: 'Outer air interface' },
    { label: 'AR multilayer', position: 'Interference optical stack' },
    { label: 'Hard coat', position: 'Abrasion shield layer' },
    { label: 'Primer / adhesion layer', position: 'Impact & bond bridge' },
    { label: 'Optical lens substrate', position: 'Base refractive resin' }
  ];

  const coatingCards = [
    {
      title: 'Anti-Reflective (AR)',
      summary: 'Reduces surface reflections for clearer vision and cleaner appearance.',
      iconIdx: 0,
      layerIdx: 1,
      detail: 'Sub-wavelength metal-oxide vapour deposition layers cancel incoming front and back glare through destructive light interference, lifting visible light transmission.',
      note: 'Performance depends on the full multilayer stack and spectral reflectance verification data.'
    },
    {
      title: 'Scratch-Resistant Hard Coat',
      summary: 'Helps protect resin surfaces from everyday abrasion.',
      iconIdx: 1,
      layerIdx: 2,
      detail: 'An index-matched polysiloxane dip or spin-cured protective shell bonds directly above the primer or substrate to resist everyday micro-scratches from wiping and dust.',
      note: 'Scratch-resistant, never scratch-proof; proper microfibre cleaning remains essential.'
    },
    {
      title: 'Hydrophobic & Oleophobic',
      summary: 'Repels water, smudges, and oils for easier lens cleaning.',
      iconIdx: 2,
      layerIdx: 0,
      detail: 'A fluorine-based ultra-thin outer sealing layer increases water contact angle and lowers surface energy so droplets, fingerprints, and skin oils bead away easily.',
      note: 'Makes wiping faster and cleaner; does not make a lens self-cleaning.'
    },
    {
      title: 'UV Protection',
      summary: 'Helps reduce ultraviolet transmission across specified wavelengths.',
      iconIdx: 3,
      layerIdx: 3,
      detail: 'UV absorbers blended into the optical substrate matrix and primer interface combine with back-surface AR tuning to limit transmitted and reflected ultraviolet rays.',
      note: 'Effective UV cut-off depends on both the base resin chemistry and product-specific spectral testing.'
    },
    {
      title: 'Blue-Violet Filtering',
      summary: 'Selectively attenuates portions of visible blue-violet light.',
      iconIdx: 5,
      layerIdx: 1,
      detail: 'Engineered using selective in-mass monomers or tuned optical interference layers to attenuate portions of short-wavelength visible light across digital and indoor lighting.',
      note: 'Requires measured 380–780 nm spectral transmission curves rather than tint impression alone.'
    },
    {
      title: 'Photochromic Overview',
      summary: 'Adapts transmission smoothly when exposed to UV daylight.',
      iconIdx: 6,
      layerIdx: 4,
      detail: 'UV-responsive photochromic molecules dispersed near or imbibed into the front optical substrate transition rapidly between clear indoor states and darkened outdoor tint.',
      note: 'Darkening speed and maximum tint depth vary with ambient UV intensity and temperature.'
    }
  ];

  const activeCard = coatingCards[selectedIdx] || coatingCards[0];
  const activeLayer = layerStack[activeCard.layerIdx];

  return (
    <div className="coatings-showcase">
      <div className="coating-cards-grid">
        {coatingCards.map((card, i) => (
          <button
            type="button"
            key={card.title}
            aria-pressed={selectedIdx === i}
            className={`coating-visual-card ${selectedIdx === i ? 'is-active' : ''}`}
            onClick={() => setSelectedIdx(i)}
          >
            <div className="coating-visual-icon"><CoatingCardIcon index={card.iconIdx} /></div>
            <b>{card.title}</b>
            <p>{card.summary}</p>
          </button>
        ))}
      </div>

      <div className="coating-explorer">
        <div className="stack-card">
          <div className="stack-label">LENS CROSS-SECTION <span>SCHEMATIC</span></div>
          <div className="stack-visual">
            <div className="stack-rays" />
            <div className="stack-layers" role="img" aria-label={`Highlighted layer: ${activeLayer.label}`}>
              {layerStack.map((layer, i) => (
                <div
                  key={layer.label}
                  className={`layer layer-${i} ${activeCard.layerIdx === i ? 'active' : ''}`}
                >
                  <span>{layer.label}</span>
                  <i />
                </div>
              ))}
            </div>
          </div>
          <div className="stack-caption">Schematic representation — coating architecture and availability vary by lens material and supplier package.</div>
        </div>

        <aside className="coat-detail-panel" aria-live="polite">
          <div className="coat-detail-icon">
            <CoatingCardIcon index={activeCard.iconIdx} />
          </div>
          <span className="eyebrow spectrum-eyebrow">
            LAYER 0{activeCard.layerIdx + 1} · {activeLayer.position.toUpperCase()}
            <i className="spectrum-line" aria-hidden="true" />
          </span>
          <h3>{activeCard.title}</h3>
          <p className="coat-detail-copy">{activeCard.detail}</p>
          <div className="coat-detail-layer-tag">
            <span>Highlighted schematic layer</span>
            <b>{activeLayer.label}</b>
          </div>
          <p className="coat-detail-note">{activeCard.note}</p>
        </aside>
      </div>
    </div>
  );
}

function FAQ() {
  const [active, setActive] = useState(0);
  const faqs = [
    ['How do I choose a lens material?', 'Material choice depends on prescription power, frame style, lifestyle, fitting measurements, and verified supplier datasheets. An eye care professional can help weigh these factors.'],
    ['Does a higher index always mean a better lens?', 'No. Higher refractive index can support a thinner profile for higher prescriptions, but optical clarity, Abbe dispersion, weight, design, and frame fit all matter.'],
    ['Are all polycarbonate lenses the same?', 'No. Product specifications, UV cut-off, and compatible coating treatments vary by grade and supplier. Always check the technical datasheet for the exact finished product.'],
    ['How should blue-violet filtering lenses be evaluated?', 'Evaluate measured spectral transmission across 380–780 nm, the stated attenuation band and percentage, visible light transmission, and residual reflection colour rather than relying on colour alone.'],
    ['Can a lens be scratch-proof?', 'No lens coating makes a lens completely scratch-proof. Hard coatings improve everyday abrasion resistance compared with uncoated substrates; careful cleaning and storage remain essential.']
  ];

  return (
    <div className="faq-list">
      {faqs.map(([q, a], i) => (
        <div className={`faq-row ${active === i ? 'open' : ''}`} key={q}>
          <button type="button" onClick={() => setActive(active === i ? -1 : i)} aria-expanded={active === i}>
            <span>{q}</span>
            {active === i ? <Minus size={18} /> : <Plus size={18} />}
          </button>
          {active === i && <p>{a}</p>}
        </div>
      ))}
    </div>
  );
}

function App() {
  const getInitialPage = () => {
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path === '/manufacturing' || window.location.hash === '#/manufacturing') return 'manufacturing';
    if (path === '/vision-guide' || window.location.hash === '#/vision-guide') return 'vision';
    return 'home';
  };

  const [page, setPage] = useState(getInitialPage);
  const [mfgInitialStep, setMfgInitialStep] = useState(0);
  const [visionInitialIdx, setVisionInitialIdx] = useState(0);
  const [query, setQuery] = useState('');
  const [heroSlide, setHeroSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showPolymerNotes, setShowPolymerNotes] = useState(false);
  const heroRef = React.useRef(null);
  const dragRef = React.useRef({ active: false, dragging: false, startX: 0, startY: 0, pointerId: null });

  const navigate = React.useCallback((targetPage, hashOrStep = '') => {
    if (targetPage === 'manufacturing') {
      const stepIdx = typeof hashOrStep === 'number' ? hashOrStep : 0;
      setMfgInitialStep(stepIdx);
      setPage('manufacturing');
      if (window.location.pathname !== '/manufacturing') {
        window.history.pushState({ page: 'manufacturing' }, '', '/manufacturing');
      }
      document.title = 'Lens Manufacturing Process | CLARYX';
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (targetPage === 'vision') {
      const condIdx = typeof hashOrStep === 'number' ? hashOrStep : 0;
      setVisionInitialIdx(condIdx);
      setPage('vision');
      if (window.location.pathname !== '/vision-guide') {
        window.history.pushState({ page: 'vision' }, '', '/vision-guide');
      }
      document.title = 'Eye Conditions & Vision Science | CLARYX';
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    const hash = typeof hashOrStep === 'string' && hashOrStep.startsWith('#') ? hashOrStep : '';
    const nextUrl = hash && hash !== '#home' ? `/${hash}` : '/';
    if (`${window.location.pathname}${window.location.hash}` !== nextUrl) {
      window.history.pushState({ page: 'home', hash }, '', nextUrl);
    }
    setPage('home');
    document.title = 'CLARYX — Optical Lens Materials, Designs & Surface Technology';

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        if (hash && hash !== '#home') {
          const targetEl = document.getElementById(hash.slice(1));
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
      });
    });
  }, []);

  useEffect(() => {
    document.title =
      page === 'manufacturing'
        ? 'Lens Manufacturing Process | CLARYX'
        : page === 'vision'
          ? 'Eye Conditions & Vision Science | CLARYX'
          : 'CLARYX — Optical Lens Materials, Designs & Surface Technology';
  }, [page]);

  useEffect(() => {
    const onPopState = () => {
      const next = getInitialPage();
      setPage(next);
      if (next !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const filteredGlossary = useMemo(
    () => glossary.filter(([term, def]) => `${term} ${def}`.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const changeHeroSlide = React.useCallback(
    direction => setHeroSlide(current => (current + direction + heroSlides.length) % heroSlides.length),
    []
  );

  useEffect(() => {
    if (isDragging || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setTimeout(() => setHeroSlide(current => (current + 1) % heroSlides.length), 6500);
    return () => window.clearTimeout(timer);
  }, [heroSlide, isDragging]);

  useEffect(() => {
    const onKeyDown = event => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.querySelector('.material-modal')) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const target = event.target;
      if (
        target instanceof Element &&
        (target.closest('input, textarea, select, [contenteditable="true"], .table-scroll') ||
          target.getAttribute('contenteditable') === 'true')
      ) {
        return;
      }
      const rect = heroRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom <= 80) return;
      event.preventDefault();
      changeHeroSlide(event.key === 'ArrowRight' ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [changeHeroSlide]);

  const handleHeroPointerDown = event => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    dragRef.current = {
      active: true,
      dragging: false,
      startX: event.clientX,
      startY: event.clientY,
      pointerId: event.pointerId
    };
  };

  const handleHeroPointerMove = event => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.dragging) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        state.active = false;
        return;
      }
      if (Math.abs(dx) < 8 || Math.abs(dx) <= Math.abs(dy)) return;
      state.dragging = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture?.(event.pointerId);
    }
    setDragOffset(dx);
  };

  const endHeroDrag = event => {
    const state = dragRef.current;
    if (!state.active || state.pointerId !== event.pointerId) return;
    const finalOffset = event.clientX - state.startX;
    const wasDragging = state.dragging;
    dragRef.current = { active: false, dragging: false, startX: 0, startY: 0, pointerId: null };
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    setIsDragging(false);
    setDragOffset(0);
    if (wasDragging && Math.abs(finalOffset) > 60) {
      changeHeroSlide(finalOffset < 0 ? 1 : -1);
    }
  };

  const activeSlide = heroSlides[heroSlide];
  const prevIndex = (heroSlide - 1 + heroSlides.length) % heroSlides.length;
  const nextIndex = (heroSlide + 1) % heroSlides.length;

  const techLayers = [
    {
      step: '01 / FOUNDATION',
      title: 'Base material',
      desc: 'The substrate sets the foundation: refractive index, weight, Abbe dispersion, and impact behaviour.',
      action: 'Explore materials',
      href: '#materials',
      icon: <Layers3 size={20} />,
      img: '/images/mfg-step-02.jpg',
      alt: 'Clear optical lens blanks in ascending edge thickness representing base lens materials'
    },
    {
      step: '02 / VISION',
      title: 'Optical design',
      desc: 'Prescription and viewing tasks shape lens power zones — from single vision to progressive geometries.',
      action: 'Explore lens design',
      href: '#designs',
      icon: <Eye size={20} />,
      img: '/images/mfg-step-01.jpg',
      alt: 'Optical wireframe surface mapping monitor and prescription frame-tracing workstation'
    },
    {
      step: '03 / PRECISION',
      title: 'Lab surfacing & finishing',
      desc: 'Prescription surfacing, polishing, and edging translate blank geometry to the wearer’s frame.',
      action: 'See lab workflow',
      href: '#manufacturing',
      icon: <ScanLine size={20} />,
      img: '/images/mfg-step-04.jpg',
      alt: 'CNC diamond-point surfacing spindle shaping precision optical back-surface curves'
    },
    {
      step: '04 / PROTECTION',
      title: 'Surface treatment',
      desc: 'Coating stacks add abrasion resistance, manage surface reflections, and make daily cleaning easier.',
      action: 'Explore coatings',
      href: '#coatings',
      icon: <ShieldCheck size={20} />,
      img: '/images/mat-174-2.jpg',
      alt: 'Split lens reflection test comparing uncoated glass surface glare against multi-layer AR coating'
    }
  ];

  const lensRangeCards = [
    {
      title: 'BLUE-FILTER OPTICS',
      accent: '#1a68c4',
      desc: 'Spectral filtering overview for connected digital environments.',
      img: '/images/range-blue.jpg',
      alt: 'Woman smiling softly in warm natural light wearing clear prescription eyeglasses',
      href: '#designs'
    },
    {
      title: 'DIGITAL / OFFICE',
      accent: '#233b6e',
      desc: 'Near and intermediate focused design for desk and screen tasks.',
      img: '/images/range-digital.jpg',
      alt: 'Man in office with blue screen light reflecting on clear prescription glasses',
      href: '#designs'
    },
    {
      title: 'PROGRESSIVE',
      accent: '#d96c1f',
      desc: 'Gradual distance, corridor, and near focus without segment lines.',
      img: '/images/range-progressive.jpg',
      alt: 'Mature man wearing rectangular progressive eyeglasses',
      href: '#designs'
    },
    {
      title: 'PHOTOCHROMIC',
      accent: '#188868',
      desc: 'Adaptive transmission in changing UV and daylight conditions.',
      img: '/images/range-photochromic.jpg',
      alt: 'Woman smiling outdoors in sunlight wearing dark photochromic sunglasses',
      href: '#designs'
    },
    {
      title: 'SINGLE VISION',
      accent: '#18344e',
      desc: 'Focused prescription clarity for one primary viewing distance.',
      img: '/images/range-single-vision.jpg',
      alt: 'Boy wearing classic round dark single-vision prescription eyeglasses',
      href: '#designs'
    }
  ];

  const polyComparisonRows = [
    ['Refractive index', '≈ 1.498', '≈ 1.586', '≈ 1.53'],
    ['Abbe number', '≈ 58', '≈ 30–31', '≈ 43–45'],
    ['Density', '≈ 1.32 g/cm³', '≈ 1.20–1.22 g/cm³', '≈ 1.11 g/cm³'],
    ['Impact resistance', 'Good for general use', 'Very high', 'Very high'],
    ['Dispersion', 'Low', 'Higher', 'Moderate; lower than PC']
  ];

  const polyCompareCols = [
    { name: 'CR-39', idx: 1 },
    { name: 'Polycarbonate', idx: 2 },
    { name: 'Trivex', idx: 3 }
  ];

  return (
    <>
      <IntroAnimation />
      <Nav currentPage={page} onNavigate={navigate} />
      {page === 'manufacturing' ? (
        <ManufacturingPage
          initialStep={mfgInitialStep}
          onNavigateHome={hash => navigate('home', hash)}
        />
      ) : page === 'vision' ? (
        <VisionProblemsPage
          initialCondition={visionInitialIdx}
          onNavigateHome={hash => navigate('home', hash)}
        />
      ) : (
      <main id="home">
        <section
          ref={heroRef}
          className={`hero shell${isDragging ? ' is-dragging' : ''}`}
          onPointerDown={handleHeroPointerDown}
          onPointerMove={handleHeroPointerMove}
          onPointerUp={endHeroDrag}
          onPointerCancel={endHeroDrag}
        >
          <div className="hero-image" role="region" aria-label="CLARYX optical technology image carousel" aria-roledescription="carousel">
            {heroSlides.map((slide, index) => {
              const isCurrent = index === heroSlide;
              const isPrev = index === prevIndex;
              const isNext = index === nextIndex;
              const slideStyle = { backgroundImage: `url(${slide.src})` };
              if (isDragging && dragOffset !== 0) {
                if (isCurrent) {
                  slideStyle.transform = `translateX(${dragOffset}px)`;
                  slideStyle.opacity = 1;
                } else if (dragOffset > 0 && isPrev) {
                  slideStyle.transform = `translateX(calc(-100% + ${dragOffset}px))`;
                  slideStyle.opacity = 1;
                } else if (dragOffset < 0 && isNext) {
                  slideStyle.transform = `translateX(calc(100% + ${dragOffset}px))`;
                  slideStyle.opacity = 1;
                }
              }
              return (
                <div
                  key={slide.src}
                  className={`hero-slide ${isCurrent ? 'is-active' : isPrev ? 'is-before' : ''}`}
                  style={slideStyle}
                  aria-hidden="true"
                />
              );
            })}
          </div>
          <div className="hero-shade" />

          <div className="hero-inner shell">
            <div className="hero-content">
              <span className="eyebrow light spectrum-eyebrow">{activeSlide.eyebrow}<i className="spectrum-line" aria-hidden="true" /></span>
              <div className="hero-slide-copy">
                <TypewriterTitle title={activeSlide.title} em={activeSlide.em} slideKey={heroSlide} />
              </div>
              <p className="hero-subtitle">{activeSlide.copy}</p>
              <div className="hero-ctas">
                <a className="button button-light" href="#materials">Explore Our Lenses <ArrowRight size={16} /></a>
                <a className="button button-ghost" href="#about">About Claryx</a>
              </div>
            </div>
          </div>

          <div className="hero-bottom-bar">
            <div className="shell hero-bottom-grid">
              <div className="hero-pillars-strip">
                <span><Eye size={18} /><span><b>CLEARER</b><small>VISION</small></span></span>
                <span><Feather size={18} /><span><b>GREATER</b><small>COMFORT</small></span></span>
                <span><ShieldCheck size={18} /><span><b>RELIABLE</b><small>PERFORMANCE</small></span></span>
                <span><Users size={18} /><span><b>BUILT FOR</b><small>EVERYDAY WEAR</small></span></span>
                <span className="hero-pillar-highlight"><Gem size={18} /><span><b>LOW COST,</b><small>HIGH QUALITY</small></span></span>
              </div>
              <div className="hero-controls">
                <button type="button" onClick={() => changeHeroSlide(-1)} aria-label="Previous hero image">‹</button>
                <div className="hero-dots">
                  {heroSlides.map((_, index) => (
                    <button
                      type="button"
                      key={index}
                      className={index === heroSlide ? 'active' : ''}
                      onClick={() => setHeroSlide(index)}
                      aria-label={`Show hero image ${index + 1}`}
                      aria-current={index === heroSlide ? 'true' : undefined}
                    />
                  ))}
                </div>
                <button type="button" onClick={() => changeHeroSlide(1)} aria-label="Next hero image">›</button>
              </div>
            </div>
          </div>
        </section>

        <section className="intro-section shell section-pad" id="about">
          <div className="intro-copy">
            <span className="eyebrow spectrum-eyebrow">ABOUT CLARYX<i className="spectrum-line" aria-hidden="true" /></span>
            <h2>We make the science<br />of sight <em>feel clear.</em></h2>
            <p>
              CLARYX brings together optical materials, prescription lens geometry, surface technology, and verification thinking for eye care professionals, retail partners, and lens wearers.
            </p>
            <p>
              We combine material research, optical design clarity, and verification transparency so wearers and partners can make confident lens choices.
            </p>
            <div className="intro-quick-links">
              <a href="#materials">Compare materials <ArrowUpRight size={14} /></a>
              <a href="#designs">Review lens designs <ArrowUpRight size={14} /></a>
              <a href="#coatings">Inspect coating layers <ArrowUpRight size={14} /></a>
              <a href="#quality">See QC checkpoints <ArrowUpRight size={14} /></a>
            </div>
          </div>

          <div className="about-pillars-grid">
            <article className="about-pillar-card">
              <span className="pillar-icon blue"><Gem size={20} /></span>
              <h3>Precision Engineered</h3>
              <p>Designed around optical substrate physics and clear prescription geometry.</p>
            </article>
            <article className="about-pillar-card">
              <span className="pillar-icon green"><Eye size={20} /></span>
              <h3>Everyday Comfort</h3>
              <p>Visual solutions tailored for desk work, reading, driving, and outdoor light.</p>
            </article>
            <article className="about-pillar-card">
              <span className="pillar-icon amber"><ShieldCheck size={20} /></span>
              <h3>Quality Verified</h3>
              <p>Structured inspection checkpoints across power, coatings, and batch traceability.</p>
            </article>
            <article className="about-pillar-card">
              <span className="pillar-icon slate"><Users size={20} /></span>
              <h3>Accessible Value</h3>
              <p>Transparent optical education supporting partners and everyday wearers.</p>
            </article>
          </div>
        </section>

        <section className="vision-conditions-section section-pad" id="vision-conditions">
          <div className="shell">
            <div className="mfg-home-head">
              <SectionIntro
                eyebrow="EYE ANATOMY & VISION SCIENCE"
                title={<>Why common eye<br /><em>conditions occur.</em></>}
                copy="When light rays miss the retina—focusing early in front, behind, or split across two focal planes—vision blurs. Inspect each optical ray-tracing model below or open the full detailed guide."
              />
              <a
                href="/vision-guide"
                className="button button-navy mfg-home-cta"
                onClick={event => {
                  event.preventDefault();
                  navigate('vision', 0);
                }}
              >
                View full vision guide <ArrowRight size={16} />
              </a>
            </div>

            <div className="vision-home-grid">
              {visionConditions.map((cond, idx) => (
                <button
                  type="button"
                  key={cond.id}
                  className="vision-home-card"
                  onClick={() => navigate('vision', idx)}
                  aria-label={`Open full explanation for ${cond.title}`}
                >
                  <div className="vision-home-visual">
                    <EyeConditionDiagram conditionId={cond.id} compact />
                    <span className="vision-card-num">{cond.num}</span>
                  </div>
                  <div className="vision-home-body">
                    <span className="vision-focal-pill">{cond.focalStatus}</span>
                    <h3>{cond.title}</h3>
                    <p>{cond.whyItOccurs}</p>
                    <div className="vision-home-foot">
                      <span>{cond.rxSign}</span>
                      <b>Full details <ArrowUpRight size={14} /></b>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="lens-range-section section-pad" id="specialty-concepts">
          <div className="shell">
            <SectionIntro
              eyebrow="OUR LENS RANGE"
              title={<>Solutions for Every Vision Need</>}
              copy="Overview of optical lens categories and specialty treatments across everyday and active environments."
              action="Explore Lens Designs"
              href="#designs"
            />
            <div className="lens-range-grid">
              {lensRangeCards.map(card => (
                <a className="lens-range-card" href={card.href} key={card.title}>
                  <div className="lens-range-img">
                    <SafeImage src={card.img} alt={card.alt} />
                  </div>
                  <div className="lens-range-body">
                    <b style={{ color: card.accent }}>{card.title}</b>
                    <p>{card.desc}</p>
                    <span className="lens-range-link">Explore <ArrowRight size={13} /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="tech-section section-pad" id="technology">
          <div className="shell">
            <SectionIntro
              eyebrow="THE LENS, DECODED"
              title={<>Four layers.<br /><em>One clearer view.</em></>}
              copy="A finished spectacle lens works as a complete system. Each layer shapes optical clarity, comfort, durability, and everyday care."
            />
            <div className="tech-grid">
              {techLayers.map(layer => (
                <a
                  key={layer.step}
                  href={layer.href}
                  className="tech-card"
                >
                  <div className="tech-card-top">
                    <span>{layer.step}</span>
                    {layer.icon}
                  </div>
                  <div className="tech-card-media">
                    <SafeImage src={layer.img} alt={layer.alt} />
                  </div>
                  <h3>{layer.title}</h3>
                  <p>{layer.desc}</p>
                  <span className="tech-card-btn">
                    <span>{layer.action}</span>
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="materials-section section-pad" id="materials">
          <div className="shell">
            <SectionIntro
              eyebrow="LENS INDEX GUIDE"
              title={<>Different Needs. Different Indexes.</>}
              copy="Choose the right starting point from our optical substrate library. Click any card for full details, photos, and light-refraction simulation."
            />
            <MaterialExplorer />
          </div>
        </section>

        <section className="design-section section-pad" id="designs">
          <div className="shell">
            <SectionIntro
              eyebrow="DESIGNED AROUND VISION"
              title={<>The right design<br /><em>changes everything.</em></>}
              copy="Lens geometry translates a prescription into usable vision across distance, intermediate, and near tasks."
              action="Explore design guidance"
              href="#knowledge"
            />
            <div className="design-layout">
              <div className="design-image">
                <SafeImage
                  src={image('photo-1574258495973-f010dfbb5371', 1200)}
                  alt="Eyewear frame and precision optical lenses in studio lighting"
                />
                <span className="image-tag">OPTICAL DESIGN / 02</span>
                <div className="image-caption">A lens is more than its material.<br /><small>Design the view around the wearer.</small></div>
              </div>
              <div className="design-list">
                {designs.map(([n, name, desc, benefit]) => (
                  <details className="design-item" key={name}>
                    <summary>
                      <span className="design-n">{n}</span>
                      <span><b>{name}</b><small>{desc}</small></span>
                      <Plus size={17} />
                    </summary>
                    <p>{benefit} Exact power ranges, corridor options, and compatible materials depend on the selected lens product and supplier specification.</p>
                  </details>
                ))}
              </div>
            </div>
            <div className="progressive-row">
              <div>
                <span className="eyebrow spectrum-eyebrow">A CLOSER LOOK / PROGRESSIVE<i className="spectrum-line" aria-hidden="true" /></span>
                <h3>One lens, a gradual<br /><em>journey through focus.</em></h3>
                <p>
                  Power progresses from distance (top) through an intermediate corridor to near (bottom). Fitting cross placement, monocular PD, fitting height, and frame geometry are essential considerations; side peripheral zones inherently contain unwanted astigmatism that varies by design.
                </p>
                <a className="text-link" href="#knowledge">Read progressive lens guide <ArrowUpRight size={16} /></a>
              </div>
              <LensDiagram />
            </div>
          </div>
        </section>

        <section className="coatings-section section-pad" id="coatings">
          <div className="shell">
            <SectionIntro
              eyebrow="COATINGS & TREATMENTS"
              title={<>Advanced Coatings for Clearer, Longer Lasting Vision</>}
              copy="Each coating layer performs a specific role — from abrasion resistance to reflection management and easy cleaning. Select any coating card below to inspect its layer in the lens cross-section."
              action="Learn More"
              href="#polycarbonate"
            />
            <CoatingExplorer />
          </div>
        </section>

        <section className="feature-section" id="polycarbonate">
          <div className="feature-photo">
            <SafeImage
              src={image('photo-1591076482161-42ce6da69f67', 1400)}
              alt="Close-up of lightweight prescription eyewear"
            />
          </div>
          <div className="feature-content">
            <span className="eyebrow light spectrum-eyebrow">MATERIAL DEEP DIVE / 01<i className="spectrum-line" aria-hidden="true" /></span>
            <span className="feature-index">1.586</span>
            <h2>Polycarbonate,<br /><em>in focus.</em></h2>
            <p>
              A lightweight thermoplastic lens material valued for high impact resistance and intrinsic UV absorption. In plain terms: it is thin, tough, and well-suited to rimless or active frames, though its lower Abbe number means verifying optical design and coatings carefully.
            </p>
            <div className="feature-specs">
              <span><b>1.586</b><small>Indicative refractive index*</small></span>
              <span><b>UV</b><small>Substrate characteristics vary</small></span>
              <span><b>QC</b><small>Verify via datasheet</small></span>
            </div>
            <a className="button button-light" href="#poly-detail">Explore polycarbonate guide <ArrowUpRight size={17} /></a>
            <small className="source-note">*Indicative material-category value; verify exact grade specifications with supplier documentation.</small>
          </div>
        </section>

        <section className="poly-detail section-pad" id="poly-detail">
          <div className="shell">
            <SectionIntro
              eyebrow="POLYCARBONATE / EDUCATIONAL GUIDE"
              title={<>From blank to<br /><em>finished optics.</em></>}
              copy="Upstream polymer and blank producers mould raw resin into finished or semi-finished blanks, which optical prescription laboratories then surface, coat, and inspect."
            />
            <div className="plain-summary-bar">
              <div>
                <b>Plain-language summary</b>
                <p>Most prescription labs work from pre-moulded finished or semi-finished blanks rather than raw resin pellets. The expandable notes below outline upstream polymer chemistry and spectral testing for professionals.</p>
              </div>
              <button type="button" className="toggle-tech-btn" onClick={() => setShowPolymerNotes(v => !v)} aria-expanded={showPolymerNotes}>
                {showPolymerNotes ? 'Hide upstream polymer details' : 'Show upstream polymer & testing details'}
                {showPolymerNotes ? <Minus size={15} /> : <Plus size={15} />}
              </button>
            </div>

            {showPolymerNotes && (
              <>
                <div className="poly-flow">
                  <div className="poly-flow-title"><b>Upstream blank moulding overview (supplier stage)</b><span>EDUCATIONAL REFERENCE</span></div>
                  <div className="poly-flow-steps">
                    {[
                      ['01', 'Resin preparation', 'Optical-grade pellets are handled in clean conditions by the blank producer.'],
                      ['02', 'Drying', 'Moisture control precedes melt processing according to resin supplier guidance.'],
                      ['03', 'Plasticisation', 'Controlled heat softens the thermoplastic resin for moulding.'],
                      ['04', 'Injection moulding', 'Precision tooling forms a finished or semi-finished lens blank.'],
                      ['05', 'Cooling & demoulding', 'Blanks are released under controlled cooling to manage internal stress.'],
                      ['06', 'Blank inspection', 'Homogeneity, surface quality, and lot traceability are screened before shipping to labs.']
                    ].map(([n, t, d]) => (
                      <article className="poly-flow-card" key={n}><span>{n}</span><b>{t}</b><p>{d}</p></article>
                    ))}
                  </div>
                </div>
                <div className="polymer-routes">
                  <article>
                    <span className="eyebrow spectrum-eyebrow">RESIN ORIGIN<i className="spectrum-line" aria-hidden="true" /></span>
                    <h3>Upstream polymer<br /><em>production.</em></h3>
                    <p>Optical-grade BPA polycarbonate is produced by chemical resin manufacturers via interfacial polymerisation or melt transesterification. This is an educational summary of upstream material origin, not an operating specification.</p>
                  </article>
                  <article>
                    <span className="eyebrow spectrum-eyebrow">BLUE-FILTER VALIDATION<i className="spectrum-line" aria-hidden="true" /></span>
                    <h3>Ask for the curve,<br /><em>not just the colour.</em></h3>
                    <p>For blue-violet filtering lenses, review measured spectral transmission across 380–780 nm, attenuation band percentage, visible light transmission, residual reflection hue, and durability across the full hard coat and AR stack.</p>
                  </article>
                  <article>
                    <span className="eyebrow spectrum-eyebrow">PROGRESSIVE FITTING<i className="spectrum-line" aria-hidden="true" /></span>
                    <h3>Design and coating<br /><em>are separate choices.</em></h3>
                    <p>A progressive lens combines distance, corridor, and near zones. Freeform designs may require monocular PD, fitting height, vertex distance, pantoscopic tilt, and face-form wrap — confirmed independently of the coating package.</p>
                  </article>
                </div>
              </>
            )}

            <div className="poly-panels">
              <article className="poly-panel">
                <span className="eyebrow spectrum-eyebrow">TWO BLANK TYPES<i className="spectrum-line" aria-hidden="true" /></span>
                <h3>Finished or<br /><em>semi-finished?</em></h3>
                <div className="blank-compare">
                  <div><div className="blank-shape finished" /><b>Finished blank</b><p>Both optical surfaces are pre-formed to standard spherical or aspheric powers for edging.</p></div>
                  <div><div className="blank-shape semi" /><b>Semi-finished blank</b><p>Front base curve is prepared; the back surface is surfaced in the lab to the exact prescription.</p></div>
                </div>
                <small>Illustrative cross-section; actual blank geometry varies by supplier.</small>
              </article>
              <article className="poly-panel poly-coat-panel">
                <span className="eyebrow spectrum-eyebrow">SURFACE ARCHITECTURE<i className="spectrum-line" aria-hidden="true" /></span>
                <h3>Protection in<br /><em>purposeful layers.</em></h3>
                <div className="mini-stack">
                  {['Hydrophobic / oleophobic topcoat', 'Anti-reflective multilayer', 'Hard coat', 'Primer (where specified)', 'Polycarbonate substrate'].map((x, i) => (
                    <div className={`mini-layer ml-${i}`} key={x}><span>{x}</span><i /></div>
                  ))}
                </div>
                <p className="poly-caption">Schematic stack only. Exact layer sequence and compatibility depend on the confirmed coating system.</p>
              </article>
            </div>

            <div className="poly-lower">
              <div className="poly-checks">
                <span className="eyebrow spectrum-eyebrow">VERIFICATION POINTS<i className="spectrum-line" aria-hidden="true" /></span>
                <h3>Quality checks that<br />make performance <em>visible.</em></h3>
                <div className="qc-pills">
                  {['Lensometry / focimeter', 'Progressive layout', 'Spectral transmission', 'Reflectance', 'Coating adhesion', 'Abrasion resistance', 'Humidity exposure', 'Visual inspection', 'Stress / birefringence'].map(x => (
                    <span key={x}><Check size={13} />{x}</span>
                  ))}
                </div>
              </div>
              <div className="poly-compare">
                <span className="eyebrow spectrum-eyebrow">MATERIAL CONTEXT / INDICATIVE<i className="spectrum-line" aria-hidden="true" /></span>
                <h3>CR-39, polycarbonate<br />&amp; Trivex</h3>
                <div className="table-scroll desktop-compare-table">
                  <table className="compare-table">
                    <thead>
                      <tr><th>Consideration</th><th>CR-39</th><th>Polycarbonate</th><th>Trivex</th></tr>
                    </thead>
                    <tbody>
                      {polyComparisonRows.map(row => (
                        <tr key={row[0]}>
                          {row.map((c, i) => <td key={`${row[0]}-${i}`}>{c}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mobile-compare-cards">
                  {polyCompareCols.map(col => (
                    <article className="mobile-compare-card" key={col.name}>
                      <div className="mobile-compare-card-head"><strong>{col.name}</strong></div>
                      <dl className="mobile-compare-dl">
                        {polyComparisonRows.map(row => (
                          <div key={row[0]}>
                            <dt>{row[0]}</dt>
                            <dd>{row[col.idx]}</dd>
                          </div>
                        ))}
                      </dl>
                    </article>
                  ))}
                </div>
                <p className="disclaimer">Representative material-category figures only; actual values depend on formulation, supplier, and test method. Confirm each grade against approved technical documentation.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="manufacturing-section section-pad" id="manufacturing">
          <div className="shell">
            <div className="mfg-home-head">
              <SectionIntro
                eyebrow="PRESCRIPTION LAB WORKFLOW"
                title={<>How a prescription<br /><em>lens is made.</em></>}
                copy="Prescription lenses are typically fabricated from pre-manufactured finished or semi-finished blanks through surfacing, polishing, coating, and edging — click any stage to inspect its full step-by-step guide and images."
              />
              <a
                href="/manufacturing"
                className="button button-navy mfg-home-cta"
                onClick={event => {
                  event.preventDefault();
                  navigate('manufacturing', 0);
                }}
              >
                View detailed information <ArrowRight size={16} />
              </a>
            </div>
            <div className="process-track">
              {manufacturingSteps.map((step, idx) => (
                <button
                  type="button"
                  className="process-step process-step-btn"
                  key={step.num}
                  onClick={() => navigate('manufacturing', idx)}
                  aria-label={`Inspect step ${step.num}: ${step.shortTitle}`}
                >
                  <span>{step.num}</span>
                  <i className="process-node" />
                  <div className="process-thumb">
                    <img src={step.img} alt={step.alt} loading="lazy" />
                  </div>
                  <b>{step.shortTitle}</b>
                  <small>{step.shortDesc}</small>
                </button>
              ))}
            </div>
            <div className="manufacturing-notes">
              <div><span className="eyebrow spectrum-eyebrow">TRANSPARENCY NOTE<i className="spectrum-line" aria-hidden="true" /></span><h3>Blank sourcing vs.<br />lab finishing.</h3></div>
              <p>
                Polycarbonate blanks are typically injection-moulded by upstream blank producers, while conventional CR-39 and high-index blanks are cast-polymerised. Prescription laboratories then surface, coat, edge, and verify each order. Specific supplier capabilities and lab documentation are published per confirmed product.
              </p>
              <a
                href="/manufacturing"
                className="text-link"
                onClick={event => {
                  event.preventDefault();
                  navigate('manufacturing', 0);
                }}
              >
                Explore all 9 stages with images <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="quality-section section-pad" id="quality">
          <div className="shell quality-grid">
            <div className="quality-copy">
              <span className="eyebrow light spectrum-eyebrow">QUALITY, MADE VISIBLE<i className="spectrum-line" aria-hidden="true" /></span>
              <h2>Trust is built<br />into <em>the checks.</em></h2>
              <p>
                Optical quality is evaluated across power accuracy, surface condition, coating durability, spectral transmission, and batch traceability. Relevant industry standards should be supported by valid test reports for each confirmed product.
              </p>
              <a className="button button-light" href="#retail-partners">Partner &amp; quality enquiries <ArrowUpRight size={16} /></a>
            </div>
            <div className="quality-checks">
              {[
                ['01', 'Optical power', 'Lensometry / focimeter'],
                ['02', 'Lens layout', 'Progressive marking & verification'],
                ['03', 'Surface & dimensions', 'Visual and dimensional inspection'],
                ['04', 'Material integrity', 'Stress / birefringence inspection'],
                ['05', 'Coating performance', 'Adhesion, abrasion & reflectance'],
                ['06', 'Spectral behaviour', 'Transmission and UV verification'],
                ['07', 'Batch traceability', 'Product and lot documentation']
              ].map(([n, t, d]) => (
                <div className="quality-check" key={n}><span>{n}</span><b>{t}</b><small>{d}</small><Check size={15} /></div>
              ))}
            </div>
            <p className="standards-note">
              Reference standards commonly used in ophthalmic optics include ISO 8980, ISO 14889, and ISO 12312-1. Compliance applies only where backed by current, product-specific test documentation; certificates are not asserted on this page without published evidence.
            </p>
          </div>
        </section>

        <section className="retail-partners pro-banner" id="retail-partners">
          <div className="pro-banner-bg">
            <SafeImage
              src={image('photo-1500530855697-b586d89ba3ee', 1600)}
              alt="Open mountain horizon representing clarity and partnership"
            />
          </div>
          <div className="pro-banner-shade" />
          <div className="shell pro-banner-grid">
            <div className="pro-banner-copy">
              <span className="eyebrow light spectrum-eyebrow">FOR EYE CARE PROFESSIONALS<i className="spectrum-line" aria-hidden="true" /></span>
              <h2>CLARYX lenses, closer to you.</h2>
              <p>
                Partner with CLARYX for clear lens education, transparent substrate guidance, and consistent verification standards across every optical collection.
              </p>
            </div>
            <div className="pro-banner-actions">
              <a className="pro-action-col" href="#materials">
                <Users size={24} />
                <b>SUBSTRATE LIBRARY</b>
                <ArrowRight size={15} />
              </a>
              <a className="pro-action-col" href="#knowledge">
                <FileText size={24} />
                <b>TECHNICAL MANUALS</b>
                <ArrowRight size={15} />
              </a>
              <a
                className="pro-action-col"
                href="/manufacturing"
                onClick={event => {
                  event.preventDefault();
                  navigate('manufacturing', 0);
                }}
              >
                <Handshake size={24} />
                <b>LAB WORKFLOW</b>
                <ArrowRight size={15} />
              </a>
              <a className="pro-action-col" href="#quality">
                <Headphones size={24} />
                <b>QUALITY CHECKS</b>
                <ArrowRight size={15} />
              </a>
            </div>
          </div>
        </section>

        <section className="knowledge-section section-pad" id="knowledge">
          <div className="shell">
            <SectionIntro
              eyebrow="KNOWLEDGE, SHARED"
              title={<>Good questions lead<br />to <em>clearer choices.</em></>}
              copy="A practical resource for optical materials, lens design terminology, and reference documentation."
            />
            <div className="knowledge-grid">
              <div className="knowledge-feature">
                <div className="knowledge-visual"><div className="knowledge-lens" /><span>OPTICAL<br />KNOWLEDGE</span><ArrowUpRight size={22} /></div>
                <div className="knowledge-feature-copy">
                  <span className="eyebrow spectrum-eyebrow">FIELD GUIDE / 01<i className="spectrum-line" aria-hidden="true" /></span>
                  <h3>A practical guide<br />to lens materials.</h3>
                  <p>Start with the factors behind material selection — refractive index, Abbe dispersion, weight, and frame fit.</p>
                  <a href="#materials" className="text-link">Explore material library <ArrowRight size={16} /></a>
                </div>
              </div>
              <div className="glossary">
                <div className="glossary-head">
                  <div>
                    <span className="eyebrow spectrum-eyebrow">THE GLOSSARY<i className="spectrum-line" aria-hidden="true" /></span>
                    <h3>Optics, in plain words.</h3>
                  </div>
                  <label className="glossary-search">
                    <Search size={15} />
                    <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Find a term" aria-label="Search glossary" />
                  </label>
                </div>
                <div className="glossary-list">
                  {filteredGlossary.map(([term, def]) => (
                    <details key={term}>
                      <summary>{term}<Plus size={15} /></summary>
                      <p>{def}</p>
                    </details>
                  ))}
                  {filteredGlossary.length === 0 && <p className="no-results">No glossary terms found. Try another search.</p>}
                </div>
                <div className="downloads-list">
                  <a className="download-card" href="/downloads/CLARYX_Complete_Optical_Material_Technology_Website_Manual.pdf" download>
                    <div className="download-icon"><Download size={18} /></div>
                    <div><b>Optical material technology manual</b><small>Technical reference · PDF</small></div>
                    <ArrowUpRight size={15} />
                  </a>
                  <a className="download-card" href="/downloads/CLARYX_Polycarbonate_Optical_Lens_Technical_Guide.pdf" download>
                    <div className="download-icon"><Download size={18} /></div>
                    <div><b>Polycarbonate lens guide</b><small>Manufacturing &amp; material science · PDF</small></div>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="shell faq-grid">
            <div>
              <span className="eyebrow spectrum-eyebrow">GOOD TO KNOW<i className="spectrum-line" aria-hidden="true" /></span>
              <h2>Clear answers.<br /><em>Better vision.</em></h2>
              <p>Browse the materials, lens designs, and coatings sections for more optical guidance.</p>
            </div>
            <FAQ />
          </div>
        </section>
      </main>
      )}
      <Footer currentPage={page} onNavigate={navigate} />
    </>
  );
}

export default App;
