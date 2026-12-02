import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Eye,
  Focus,
  Glasses,
  Layers3,
  ShieldCheck,
  X
} from 'lucide-react';
import { visionConditions } from './data.js';
import EyeConditionDiagram from './EyeConditionDiagram.jsx';

function ConditionDetailModal({
  condition,
  slideDir = 'next',
  totalConditions,
  onClose,
  onPrev,
  onNext,
  onNavigateHome
}) {
  const [modalCorrected, setModalCorrected] = useState(false);

  useEffect(() => {
    setModalCorrected(false);
  }, [condition.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = event => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <div className="material-modal-backdrop mfg-modal-backdrop-anim" role="presentation" onClick={onClose}>
      <div
        className="material-modal mfg-step-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`cond-modal-title-${condition.id}`}
        data-slide-dir={slideDir}
        onClick={event => event.stopPropagation()}
      >
        <div className="material-modal-top">
          <div key={`chead-${condition.id}`} className="mfg-modal-title-anim">
            <span className="eyebrow spectrum-eyebrow">
              CONDITION {condition.num} OF {String(totalConditions).padStart(2, '0')} · {condition.tag.toUpperCase()}
              <i className="spectrum-line" aria-hidden="true" />
            </span>
            <h3 id={`cond-modal-title-${condition.id}`}>{condition.title}</h3>
            <p className="modal-subtitle">{condition.shortDesc}</p>
          </div>
          <div className="modal-top-actions">
            <button type="button" className="modal-nav-btn" onClick={onPrev} aria-label="Previous eye condition">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext} aria-label="Next eye condition">
              <ChevronRight size={18} />
            </button>
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close condition details">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="material-modal-grid">
          <div key={`cmedia-${condition.id}`} className="material-modal-media mfg-modal-media-anim">
            <div className="modal-media-tabs" role="group" aria-label="Toggle eye lens correction">
              <button
                type="button"
                className={!modalCorrected ? 'is-active' : ''}
                onClick={() => setModalCorrected(false)}
              >
                <Eye size={14} /> Why it blurs (uncorrected)
              </button>
              <button
                type="button"
                className={modalCorrected ? 'is-active' : ''}
                onClick={() => setModalCorrected(true)}
              >
                <Glasses size={14} /> How lens corrects it
              </button>
            </div>

            <div className="modal-media-stage">
              <EyeConditionDiagram conditionId={condition.id} corrected={modalCorrected} />
            </div>

            <div className="modal-spec-strip mfg-modal-spec-strip">
              <div>
                <span>Retinal focal state</span>
                <b>{condition.focalStatus}</b>
              </div>
              <div>
                <span>Optical lens solution</span>
                <b>{condition.rxSign}</b>
              </div>
            </div>
          </div>

          <div key={`cbody-${condition.id}`} className="material-modal-body mfg-modal-body-anim">
            <div className="modal-section">
              <h4>Why {condition.shortTitle} occurs</h4>
              <p>{condition.whyItOccurs}</p>
            </div>

            <div className="modal-section">
              <h4>Optical mechanism &amp; lens correction</h4>
              <div className="lens-effects-list">
                <div>
                  <b>Anatomical focus shift</b>
                  <p>{condition.visualCause}</p>
                </div>
                <div>
                  <b>How corrective eyewear helps</b>
                  <p>{condition.howLensHelps}</p>
                </div>
              </div>
            </div>

            <div className="modal-fit-grid">
              <div>
                <h5>Common signs &amp; symptoms</h5>
                <ul>
                  {condition.symptoms.map(item => (
                    <li key={item}>
                      <Check size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>CLARYX optical guidance</h5>
                <ul>
                  {condition.opticalNotes.map(item => (
                    <li key={item}>
                      <ShieldCheck size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="modal-footer-bar">
              <button
                type="button"
                className="modal-compare-btn"
                onClick={() => {
                  onClose();
                  onNavigateHome('#designs');
                }}
              >
                Explore matching lens designs <ArrowUpRight size={14} />
              </button>
              <button type="button" className="modal-done-btn" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}

export default function VisionProblemsPage({ initialCondition = 0, onNavigateHome }) {
  const [activeIdx, setActiveIdx] = useState(() =>
    Math.min(visionConditions.length - 1, Math.max(0, initialCondition))
  );
  const [slideDir, setSlideDir] = useState('next');
  const [showCorrection, setShowCorrection] = useState(false);
  const [modalIdx, setModalIdx] = useState(null);
  const [modalSlideDir, setModalSlideDir] = useState('next');

  useEffect(() => {
    setActiveIdx(Math.min(visionConditions.length - 1, Math.max(0, initialCondition)));
  }, [initialCondition]);

  useEffect(() => {
    const targets = document.querySelectorAll('#vision-guide-page [data-mfg-reveal]');
    if (!targets.length) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach(el => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -3% 0px' }
    );

    targets.forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        el.classList.add('is-visible');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const activeCond = visionConditions[activeIdx] || visionConditions[0];
  const modalCond = modalIdx !== null ? visionConditions[modalIdx] : null;

  const stepByDelta = (delta) => {
    setSlideDir(delta >= 0 ? 'next' : 'prev');
    setActiveIdx(idx => (idx + delta + visionConditions.length) % visionConditions.length);
  };

  const selectAt = (idx) => {
    if (idx === activeIdx) return;
    setSlideDir(idx > activeIdx ? 'next' : 'prev');
    setActiveIdx(idx);
  };

  const openModalAt = (idx) => {
    setSlideDir(idx >= activeIdx ? 'next' : 'prev');
    setModalSlideDir('next');
    setActiveIdx(idx);
    setModalIdx(idx);
  };

  const stepModalByDelta = (delta) => {
    setModalSlideDir(delta >= 0 ? 'next' : 'prev');
    setSlideDir(delta >= 0 ? 'next' : 'prev');
    setModalIdx(idx => {
      const next = (idx + delta + visionConditions.length) % visionConditions.length;
      setActiveIdx(next);
      return next;
    });
  };

  return (
    <main className="mfg-page vision-page" id="vision-guide-page">
      <section className="mfg-hero">
        <div className="shell mfg-hero-inner">
          <div className="mfg-breadcrumb-row">
            <button type="button" className="mfg-back-btn" onClick={() => onNavigateHome('#vision-conditions')}>
              <ArrowLeft size={16} /> Back to CLARYX Home
            </button>
            <span className="eyebrow light spectrum-eyebrow">
              EYE ANATOMY &amp; REFRACTIVE ERRORS<i className="spectrum-line" aria-hidden="true" />
            </span>
          </div>

          <div className="mfg-hero-grid">
            <div className="mfg-hero-copy">
              <h1>
                Why eye conditions occur —<br /><em>explained visually.</em>
              </h1>
              <p>
                Clear vision depends on incoming light rays converging precisely onto the retina.
                Explore how axial eyeball shape, corneal meridian curves, and natural lens
                ageing cause Myopia, Hypermetropia, Astigmatism, and Presbyopia—and how bespoke
                optical lenses restore crisp retinal focus.
              </p>
              <div className="mfg-hero-actions">
                <a className="button button-light" href="#vision-all-conditions">
                  Explore all 4 conditions <ArrowRight size={16} />
                </a>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => onNavigateHome('#designs')}
                >
                  Browse corrective lens designs <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="mfg-hero-metrics">
              <article>
                <Eye size={20} />
                <b>Retinal Focal Alignment</b>
                <small>See exact ray paths focusing in front of, behind, or split across the retina</small>
              </article>
              <article>
                <Focus size={20} />
                <b>Live Correction Toggle</b>
                <small>Compare the uncorrected eye directly against concave, convex, toric &amp; progressive optics</small>
              </article>
              <article>
                <Layers3 size={20} />
                <b>Substrate &amp; Index Fit</b>
                <small>Understand why 1.60, 1.67, and 1.74 high-index designs slim stronger prescriptions</small>
              </article>
              <article>
                <ShieldCheck size={20} />
                <b>Optometric Clarity</b>
                <small>Concise clinical education supporting wearers, optometrists, and optical partners</small>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="mfg-spotlight-section section-pad" id="vision-spotlight">
        <div className="shell">
          <div className="mfg-section-head" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                INTERACTIVE EYE RAY-TRACING<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>Compare uncorrected blur vs. sharp lens focus.</h2>
            </div>
            <div className="mfg-step-arrows" aria-label="Condition controls">
              <button
                type="button"
                className="mfg-arrow-btn"
                onClick={() => stepByDelta(-1)}
                aria-label="Previous eye condition"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="mfg-step-counter">
                Condition {activeCond.num} / {String(visionConditions.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                className="mfg-arrow-btn"
                onClick={() => stepByDelta(1)}
                aria-label="Next eye condition"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="mfg-stepper-rail vision-stepper-rail" role="tablist" aria-label="Refractive eye conditions" data-mfg-reveal>
            {visionConditions.map((cond, idx) => (
              <button
                type="button"
                role="tab"
                key={cond.id}
                aria-selected={idx === activeIdx}
                className={`mfg-step-pill ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => selectAt(idx)}
              >
                <span>{cond.num}</span>
                <b>{cond.shortTitle}</b>
              </button>
            ))}
          </div>

          <article
            className="mfg-spotlight-card"
            aria-live="polite"
            data-mfg-reveal
            data-slide-dir={slideDir}
          >
            <div className="vision-spotlight-media-col">
              <div className="vision-mode-bar" role="group" aria-label="Toggle lens correction in diagram">
                <button
                  type="button"
                  className={!showCorrection ? 'is-active' : ''}
                  onClick={() => setShowCorrection(false)}
                >
                  <Eye size={14} /> Uncorrected Eye
                </button>
                <button
                  type="button"
                  className={showCorrection ? 'is-active' : ''}
                  onClick={() => setShowCorrection(true)}
                >
                  <Glasses size={14} /> With Lens Correction
                </button>
              </div>
              <div key={`vis-media-${activeCond.id}`} className="mfg-spot-media-anim">
                <EyeConditionDiagram conditionId={activeCond.id} corrected={showCorrection} />
              </div>
            </div>

            <div className="mfg-spotlight-body">
              <div key={`vis-copy-${activeCond.id}`} className="mfg-spot-copy-anim">
                <span className="mfg-stage-chip">{activeCond.tag}</span>
                <h3>{activeCond.title}</h3>
                <p className="mfg-spotlight-desc">{activeCond.whyItOccurs}</p>

                <div className="mfg-tech-specs">
                  <div className="mfg-spec-box">
                    <span>Anatomical focal cause</span>
                    <b>{activeCond.visualCause}</b>
                  </div>
                  <div className="mfg-spec-box is-qc">
                    <span>How corrective lenses fix focus</span>
                    <b>{activeCond.howLensHelps}</b>
                  </div>
                </div>
              </div>

              <div className="mfg-spotlight-footer">
                <button
                  type="button"
                  className="mfg-nav-link"
                  onClick={() => stepByDelta(-1)}
                >
                  <ArrowLeft size={15} /> Previous
                </button>
                <button
                  type="button"
                  className="mfg-nav-link is-next"
                  onClick={() => stepByDelta(1)}
                >
                  Next condition <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mfg-gallery-section section-pad" id="vision-all-conditions">
        <div className="shell">
          <div className="mfg-section-head" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                COMPLETE CONDITION PROFILES<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>All eye conditions, documented in full.</h2>
              <p className="mfg-subcopy">
                Click any condition card below to open its full anatomical deep-dive frame with
                symptoms, lens geometry recommendations, and live correction toggle.
              </p>
            </div>
          </div>

          <div className="mfg-timeline-list">
            {visionConditions.map((cond, idx) => (
              <article
                key={cond.id}
                id={`vision-cond-${cond.id}`}
                role="button"
                tabIndex={0}
                data-mfg-reveal
                style={{ '--mfg-delay': `${idx * 65}ms` }}
                aria-label={`Open full details for ${cond.title}`}
                className={`mfg-step-row ${idx === activeIdx ? 'is-selected' : ''}`}
                onClick={() => openModalAt(idx)}
                onKeyDown={event => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openModalAt(idx);
                  }
                }}
              >
                <div className="vision-row-diagram">
                  <EyeConditionDiagram conditionId={cond.id} compact />
                  <span className="mfg-row-num">{cond.num}</span>
                </div>

                <div className="mfg-row-content">
                  <div className="mfg-row-top">
                    <span className="mfg-stage-chip">{cond.focalStatus}</span>
                    <span className="mfg-inspect-btn">
                      Open full explanation <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <h3>
                    {cond.num}. {cond.title}
                  </h3>
                  <p>{cond.whyItOccurs}</p>

                  <div className="mfg-row-meta">
                    <div>
                      <span>Corrective Lens</span>
                      <b>{cond.rxSign}</b>
                    </div>
                    <div>
                      <span>Key Symptom</span>
                      <b>{cond.symptoms[0]}</b>
                    </div>
                    <div>
                      <span>Suggested Options</span>
                      <b>{cond.recommendedOptions.join(' · ')}</b>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mfg-upstream-section section-pad">
        <div className="shell">
          <div className="mfg-upstream-box" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                MATCHING SOLUTIONS<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>Pair your prescription with the right lens geometry and material.</h2>
              <p>
                Understanding why retinal blur occurs helps opticians and wearers select ideal
                lens designs (single vision, aspheric, atoric, occupational, or freeform
                progressive) and high-index materials engineered for lighter, thinner eyewear.
              </p>
            </div>
            <div className="mfg-upstream-links">
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#designs')}
              >
                <span>01</span>
                <b>Explore Lens Designs</b>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#materials')}
              >
                <span>02</span>
                <b>Compare Lens Index Materials</b>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#coatings')}
              >
                <span>03</span>
                <b>Inspect Anti-Reflective Coatings</b>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {modalCond && (
        <ConditionDetailModal
          condition={modalCond}
          slideDir={modalSlideDir}
          totalConditions={visionConditions.length}
          onClose={() => setModalIdx(null)}
          onPrev={() => stepModalByDelta(-1)}
          onNext={() => stepModalByDelta(1)}
          onNavigateHome={onNavigateHome}
        />
      )}
    </main>
  );
}
