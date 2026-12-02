import React, { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Menu, X, Search, Plus, Minus, Eye, Layers3, ScanLine, ShieldCheck, Aperture, Download, Check, Play, ChevronLeft, ChevronRight, Video, Image as ImageIcon } from 'lucide-react';
import { materials, designs, coatings, glossary } from './data.js';

const image = (id, w = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;

const heroSlides = [
  { 
    src: image('photo-1447968954315-3f0c44f7313c', 1800),
    eyebrow: 'OPTICAL TECHNOLOGY, CONSIDERED',
    kicker: 'See beyond the surface.',
    title: 'Clarity is',
    em: 'engineered.',
    copy: 'Explore optical lens materials, prescription designs, surface coatings, and inspection standards built for everyday vision and accessible value.'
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

function Logo() {
  return (
    <a className="brand" href="#home" aria-label="CLARYX — see the world with us">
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

function ValueHighlights({ className = '' }) {
  return (
    <div className={`value-highlights ${className}`} aria-label="CLARYX core commitments">
      <span className="value-pill value-price"><Check size={12} />Accessible Value</span>
      <span className="value-pill value-quality"><ShieldCheck size={12} />Quality Verified</span>
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  const links = [
    ['About', '#about'],
    ['Technology', '#technology'],
    ['Materials', '#materials'],
    ['Lens design', '#designs'],
    ['Coatings', '#coatings'],
    ['Quality', '#quality'],
    ['Partners', '#retail-partners'],
    ['Knowledge', '#knowledge']
  ];

  useEffect(() => {
    const sectionIds = ['about', 'technology', 'materials', 'designs', 'coatings', 'quality', 'retail-partners', 'knowledge'];
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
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
  }, []);

  return (
    <header className={`nav-wrap ${scrolled ? 'is-scrolled' : ''}`}>
      <nav className="nav shell" aria-label="Primary navigation">
        <div className="nav-brand-group">
          <Logo />
        </div>
        <div id="primary-navigation" className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map(([label, url]) => {
            const id = url.slice(1);
            return (
              <a
                key={label}
                href={url}
                className={activeId === id ? 'is-active' : undefined}
                aria-current={activeId === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            );
          })}
        </div>
        <div className="nav-actions">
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
        <span className="eyebrow"><i /> {eyebrow}</span>
        <h2>{title}</h2>
      </div>
      <div className="intro-side">
        <p>{copy}</p>
        {action && <a className="text-link" href={href}>{action}<ArrowUpRight size={16} /></a>}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-top">
        <div className="footer-brand-col">
          <div className="footer-brand-row"><Logo /></div>
          <p className="footer-copy">
            Precision optics, made clearer. Educational reference for optical lens materials, designs, surface coatings, and verification practices.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <b>Explore</b>
            <a href="#technology">Technology</a>
            <a href="#materials">Materials</a>
            <a href="#designs">Lens design</a>
            <a href="#coatings">Coatings</a>
            <a href="#quality">Quality</a>
          </div>
          <div>
            <b>Discover</b>
            <a href="#manufacturing">Lab workflow</a>
            <a href="#retail-partners">Retail partners</a>
            <a href="#knowledge">Knowledge centre</a>
            <a href="#about">About CLARYX</a>
          </div>
          <div>
            <b>Enquiries &amp; Documentation</b>
            <a href="#retail-partners">Partner network overview</a>
            <a href="#knowledge">Technical reference PDFs</a>
            <small className="address-note">Verified business address, contact details, and product datasheets will be published once confirmed.</small>
          </div>
        </div>
      </div>
      <div className="shell footer-bottom">
        <span>© {new Date().getFullYear()} CLARYX. See the world with us.</span>
        <span>Technical figures shown are indicative material-category values unless verified in an approved product datasheet.</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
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
        {/* Incoming parallel rays */}
        {[66, 88, 132, 154].map(y => (
          <line key={`in-${y}`} x1="18" y1={y} x2="152" y2={y} stroke="#78c4e8" strokeWidth="1.8" className="sim-ray" />
        ))}
        {/* Refracted rays */}
        {rxType === 'minus' ? (
          <>
            <line x1="166" y1="66" x2="338" y2={42 - dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="88" x2="338" y2="76" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="132" x2="338" y2="144" stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            <line x1="166" y1="154" x2="338" y2={178 + dispersionSpread * 0.4} stroke="#9ed8f2" strokeWidth="1.8" className="sim-ray" />
            {/* Chromatic dispersion fringe preview on outer ray */}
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
            <span className="eyebrow"><i /> {material.family} · INDEX {material.index}</span>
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
            </div>

            <div className="modal-media-stage">
              {stageMode === 'sim' && <LensSimulation material={material} />}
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
                  <SafeImage src={image(activePhoto.id, 1000)} alt={activePhoto.alt} eager />
                  <div className="modal-media-caption">
                    <b>{material.name} reference view</b>
                    <span>{activePhoto.caption}</span>
                  </div>
                </div>
              )}
            </div>

            {material.images?.length > 0 && (
              <div className="modal-gallery-strip" aria-label={`${material.name} images`}>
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
              <span className="mat-number">0{i + 1}</span>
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
            <div className="material-orb">
              <div className="orb-shine" />
              <span>{m.index}</span>
            </div>
            <div>
              <small className="mat-tag">{m.tag}</small>
              <h3>{m.name}</h3>
              <p>{m.copy}</p>
            </div>
            <div className="mat-meta">
              <span>{m.family}</span>
              <b>Index {m.index}</b>
            </div>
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
            <span className="eyebrow"><i /> MATERIAL COMPARISON</span>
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

function CoatingExplorer() {
  const [active, setActive] = useState(1);
  return (
    <div className="coating-explorer">
      <div className="stack-card">
        <div className="stack-label">LENS CROSS-SECTION <span>SCHEMATIC</span></div>
        <div className="stack-visual">
          <div className="stack-rays" />
          <div className="stack-layers">
            {['Hydrophobic / oleophobic topcoat', 'AR multilayer', 'Hard coat', 'Primer / adhesion layer', 'Optical lens substrate'].map((l, i) => (
              <button type="button" key={l} className={`layer layer-${i} ${active === i ? 'active' : ''}`} onClick={() => setActive(i)}>
                <span>{l}</span>
                <i />
              </button>
            ))}
          </div>
        </div>
        <div className="stack-caption">Schematic representation — coating architecture and availability vary by lens material and supplier package.</div>
      </div>
      <div className="coat-list">
        {coatings.map(([name, copy, note], i) => (
          <button type="button" key={name} onClick={() => setActive(i % 5)} className={`coat-item ${active === i % 5 ? 'active' : ''}`}>
            <span className="coat-index">0{i + 1}</span>
            <span>
              <b>{name}</b>
              <small>{active === i % 5 ? copy : note}</small>
            </span>
            <ArrowUpRight size={17} />
          </button>
        ))}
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
  const [query, setQuery] = useState('');
  const [heroSlide, setHeroSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showPolymerNotes, setShowPolymerNotes] = useState(false);
  const heroRef = React.useRef(null);
  const dragRef = React.useRef({ active: false, dragging: false, startX: 0, startY: 0, pointerId: null });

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
      short: '01 · Base material',
      title: 'Base material',
      desc: 'The substrate sets the foundation: refractive index, weight, Abbe dispersion, and impact behaviour.',
      action: 'Explore materials',
      href: '#materials',
      detail: 'Controls lens thickness, weight, intrinsic UV absorption, and shatter resistance.',
      icon: <Layers3 size={20} />,
      illustration: <div className="tech-illustration material-illustration"><div className="lens-disc" /><div className="lens-disc back" /></div>
    },
    {
      step: '02 / VISION',
      short: '02 · Optical design',
      title: 'Optical design',
      desc: 'Prescription and viewing tasks shape lens power zones — from single vision to progressive geometries.',
      action: 'Explore lens design',
      href: '#designs',
      detail: 'Determines distance, intermediate corridor, near reading zones, and peripheral distortion control.',
      icon: <Eye size={20} />,
      illustration: <div className="tech-illustration vision-illustration"><div className="vision-rings" /><div className="vision-dot" /></div>
    },
    {
      step: '03 / PRECISION',
      short: '03 · Lab surfacing',
      title: 'Lab surfacing & finishing',
      desc: 'Prescription surfacing, polishing, and edging translate blank geometry to the wearer’s frame.',
      action: 'See lab workflow',
      href: '#manufacturing',
      detail: 'Turns finished or semi-finished blanks into accurately centred, frame-fitted prescription lenses.',
      icon: <ScanLine size={20} />,
      illustration: <div className="tech-illustration surface-illustration"><div className="surface-wave" /><div className="surface-wave two" /></div>
    },
    {
      step: '04 / PROTECTION',
      short: '04 · Surface treatment',
      title: 'Surface treatment',
      desc: 'Coating stacks add abrasion resistance, manage surface reflections, and make daily cleaning easier.',
      action: 'Explore coatings',
      href: '#coatings',
      detail: 'Combines hard coat, anti-reflective multilayers, and hydrophobic/oleophobic topcoats.',
      icon: <ShieldCheck size={20} />,
      illustration: <div className="tech-illustration coat-illustration"><div className="coat-ring" /><div className="coat-rays" /></div>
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
      <Nav />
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
          <div className="hero-content">
            <div className="hero-slide-copy">
              <TypewriterTitle title={activeSlide.title} em={activeSlide.em} slideKey={heroSlide} />
            </div>
            <div className="hero-ctas">
              <a className="button button-light" href="#materials">Explore lens materials <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#retail-partners">Partner information <ArrowRight size={16} /></a>
            </div>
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
        </section>

        <section className="intro-section shell section-pad" id="about">
          <div className="intro-summary-col">
            <span className="eyebrow"><i /> ABOUT CLARYX</span>
            <p className="intro-lead">
              An optical lens brand and knowledge platform connecting substrate science, lens design, surface treatments, and practical inspection standards.
            </p>
            <div className="intro-quick-links">
              <a href="#materials">Compare materials <ArrowUpRight size={14} /></a>
              <a href="#designs">Review lens designs <ArrowUpRight size={14} /></a>
              <a href="#coatings">Inspect coating layers <ArrowUpRight size={14} /></a>
              <a href="#quality">See QC checkpoints <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <div className="intro-copy">
            <h2>We make the science<br />of sight <em>feel clear.</em></h2>
            <div className="intro-bottom">
              <p>
                CLARYX brings together optical materials, prescription lens geometry, surface technology, and verification thinking for eye care professionals, retail partners, and lens wearers — pairing dependable optical standards with accessible everyday value.
              </p>
              <a className="text-link" href="#technology">Explore the four lens layers <ArrowUpRight size={16} /></a>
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
                <a key={layer.step} href={layer.href} className="tech-card">
                  <div className="tech-card-top">
                    <span>{layer.step}</span>
                    {layer.icon}
                  </div>
                  {layer.illustration}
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
              eyebrow="MATERIAL LIBRARY"
              title={<>Find the right<br /><em>starting point.</em></>}
              copy="Explore optical substrate families in plain terms and compare indicative material properties. Exact specifications depend on the confirmed grade and supplier datasheet."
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
                <span className="eyebrow"><i /> A CLOSER LOOK / PROGRESSIVE</span>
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
              eyebrow="SURFACE TECHNOLOGY"
              title={<>Layers of care.<br /><em>Made to work together.</em></>}
              copy="Each coating layer performs a specific role — from abrasion resistance to reflection management and easy cleaning. Select a layer in the schematic to inspect its purpose."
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
            <span className="eyebrow light"><i /> MATERIAL DEEP DIVE / 01</span>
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
                    <span className="eyebrow"><i /> RESIN ORIGIN</span>
                    <h3>Upstream polymer<br /><em>production.</em></h3>
                    <p>Optical-grade BPA polycarbonate is produced by chemical resin manufacturers via interfacial polymerisation or melt transesterification. This is an educational summary of upstream material origin, not an operating specification.</p>
                  </article>
                  <article>
                    <span className="eyebrow"><i /> BLUE-FILTER VALIDATION</span>
                    <h3>Ask for the curve,<br /><em>not just the colour.</em></h3>
                    <p>For blue-violet filtering lenses, review measured spectral transmission across 380–780 nm, attenuation band percentage, visible light transmission, residual reflection hue, and durability across the full hard coat and AR stack.</p>
                  </article>
                  <article>
                    <span className="eyebrow"><i /> PROGRESSIVE FITTING</span>
                    <h3>Design and coating<br /><em>are separate choices.</em></h3>
                    <p>A progressive lens combines distance, corridor, and near zones. Freeform designs may require monocular PD, fitting height, vertex distance, pantoscopic tilt, and face-form wrap — confirmed independently of the coating package.</p>
                  </article>
                </div>
              </>
            )}

            <div className="poly-panels">
              <article className="poly-panel">
                <span className="eyebrow"><i /> TWO BLANK TYPES</span>
                <h3>Finished or<br /><em>semi-finished?</em></h3>
                <div className="blank-compare">
                  <div><div className="blank-shape finished" /><b>Finished blank</b><p>Both optical surfaces are pre-formed to standard spherical or aspheric powers for edging.</p></div>
                  <div><div className="blank-shape semi" /><b>Semi-finished blank</b><p>Front base curve is prepared; the back surface is surfaced in the lab to the exact prescription.</p></div>
                </div>
                <small>Illustrative cross-section; actual blank geometry varies by supplier.</small>
              </article>
              <article className="poly-panel poly-coat-panel">
                <span className="eyebrow"><i /> SURFACE ARCHITECTURE</span>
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
                <span className="eyebrow"><i /> VERIFICATION POINTS</span>
                <h3>Quality checks that<br />make performance <em>visible.</em></h3>
                <div className="qc-pills">
                  {['Lensometry / focimeter', 'Progressive layout', 'Spectral transmission', 'Reflectance', 'Coating adhesion', 'Abrasion resistance', 'Humidity exposure', 'Visual inspection', 'Stress / birefringence'].map(x => (
                    <span key={x}><Check size={13} />{x}</span>
                  ))}
                </div>
              </div>
              <div className="poly-compare">
                <span className="eyebrow"><i /> MATERIAL CONTEXT / INDICATIVE</span>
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
            <SectionIntro
              eyebrow="PRESCRIPTION LAB WORKFLOW"
              title={<>How a prescription<br /><em>lens is made.</em></>}
              copy="Prescription lenses are typically fabricated from pre-manufactured finished or semi-finished blanks through surfacing, polishing, coating, and edging — outlined here as an educational industry workflow."
            />
            <div className="process-track">
              {[
                ['01', 'Order & Rx review', 'Verify prescription, design, index, coating, frame & fitting data'],
                ['02', 'Blank selection', 'Select finished or semi-finished blank matching curve & diameter'],
                ['03', 'Blocking', 'Secure the blank for accurate optical alignment and surfacing'],
                ['04', 'Surfacing / freeform', 'Generate required back-surface prescription geometry'],
                ['05', 'Fining & polishing', 'Refine surfaced optics to clear optical finish'],
                ['06', 'Cleaning & coating', 'Apply compatible hard coat, AR & topcoat layers'],
                ['07', 'Marking & verification', 'Check power, cylinder/axis, layout & cosmetic quality'],
                ['08', 'Edging & fitting', 'Trace and edge lens to frame shape, bevel/groove & mount'],
                ['09', 'Final inspection & dispatch', 'Verify matched pair, lot traceability & packaging']
              ].map(([n, title, desc]) => (
                <div className="process-step" key={n}>
                  <span>{n}</span>
                  <i className="process-node" />
                  <b>{title}</b>
                  <small>{desc}</small>
                </div>
              ))}
            </div>
            <div className="manufacturing-notes">
              <div><span className="eyebrow"><i /> TRANSPARENCY NOTE</span><h3>Blank sourcing vs.<br />lab finishing.</h3></div>
              <p>
                Polycarbonate blanks are typically injection-moulded by upstream blank producers, while conventional CR-39 and high-index blanks are cast-polymerised. Prescription laboratories then surface, coat, edge, and verify each order. Specific supplier capabilities and lab documentation are published per confirmed product.
              </p>
              <a href="#quality" className="text-link">See verification checkpoints <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="quality-section section-pad" id="quality">
          <div className="shell quality-grid">
            <div className="quality-copy">
              <span className="eyebrow light"><i /> QUALITY, MADE VISIBLE</span>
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

        <section className="special-section section-pad">
          <div className="shell">
            <SectionIntro
              eyebrow="SPECIALTY LENS CONCEPTS · EDUCATIONAL"
              title={<>Technology for<br /><em>different ways of seeing.</em></>}
              copy="Overview of specialty optical categories used across changing light environments and visual needs. Confirmed SKUs and exact specifications will be listed once published."
            />
            <div className="special-grid">
              {[
                ['Photochromic', 'Adapts light transmission in response to UV and visible light; activation speed and behind-windshield darkening depend on the exact product.', 'photo-1504198453319-5ce911bafcde', 'Sunglasses and photochromic optical lenses reacting to daylight'],
                ['Polarized', 'A polarizing filter reduces reflected glare from horizontal surfaces such as roads and water — distinct from a standard cosmetic tint.', 'photo-1500530855697-b586d89ba3ee', 'Bright road and sunlight glare landscape representing polarized optics'],
                ['Driving lenses', 'Optical treatments and tints can be selected for daytime or low-light driving comfort, subject to road-use transmission standards.', 'photo-1449965408869-eaa3f722e40d', 'Driver perspective on road illustrating driving lens visibility'],
                ['Myopia management', 'Specialised optical designs studied for myopia control require clinical guidance and verified product-specific documentation.', 'photo-1517841905240-472988babdf9', 'Wearer wearing clear prescription eyeglasses']
              ].map(([name, desc, img, altText], i) => (
                <article className="special-card" key={name}>
                  <div className="special-img">
                    <SafeImage src={image(img, 700)} alt={altText} />
                    <span>0{i + 1}</span>
                  </div>
                  <div className="special-text">
                    <h3>{name}</h3>
                    <p>{desc}</p>
                    <span className="availability">EDUCATIONAL TECHNOLOGY OVERVIEW</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="retail-partners section-pad" id="retail-partners">
          <div className="shell retail-partner-grid">
            <div>
              <span className="eyebrow"><i /> OUR RETAIL NETWORK</span>
              <h2>CLARYX lenses,<br /><em>closer to you.</em></h2>
              <p>
                CLARYX is structured to support optical retail partners and eye care professionals with transparent lens education, accessible pricing, and documented verification standards.
              </p>
              <span className="retail-label">ACCESSIBLE VALUE · QUALITY VERIFIED</span>
            </div>
            <div className="retail-logo-card">
              <div className="retail-brand-header"><Logo /><ValueHighlights className="retail-values" /></div>
              <div className="value-pillars">
                <article className="value-pillar">
                  <span className="pillar-tag">01 / ACCESSIBILITY</span>
                  <h3>Transparent Value</h3>
                  <p>Clear positioning across standard and specialised optical substrates without inflating everyday prescription costs.</p>
                </article>
                <article className="value-pillar">
                  <span className="pillar-tag">02 / PRECISION</span>
                  <h3>Verified Quality</h3>
                  <p>Structured inspection checkpoints across optical power, surface integrity, coating durability, and batch traceability.</p>
                </article>
              </div>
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
                  <span className="eyebrow"><i /> FIELD GUIDE / 01</span>
                  <h3>A practical guide<br />to lens materials.</h3>
                  <p>Start with the factors behind material selection — refractive index, Abbe dispersion, weight, and frame fit.</p>
                  <a href="#materials" className="text-link">Explore material library <ArrowRight size={16} /></a>
                </div>
              </div>
              <div className="glossary">
                <div className="glossary-head">
                  <div>
                    <span className="eyebrow"><i /> THE GLOSSARY</span>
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
              <span className="eyebrow"><i /> GOOD TO KNOW</span>
              <h2>Clear answers.<br /><em>Better vision.</em></h2>
              <p>Browse the materials, lens designs, and coatings sections for more optical guidance.</p>
            </div>
            <FAQ />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;
