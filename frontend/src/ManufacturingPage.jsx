import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Aperture,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Layers3,
  ShieldCheck,
  SlidersHorizontal,
  X
} from 'lucide-react';
import { manufacturingSteps } from './data.js';

function StepPhoto({ src, alt }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div className="img-fallback" role="img" aria-label={alt}>
        <Aperture size={34} />
        <span>{alt}</span>
      </div>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />;
}

function StepDetailModal({ step, slideDir = 'next', totalSteps, onClose, onPrev, onNext, onSyncSpotlight }) {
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
        aria-labelledby={`step-modal-title-${step.id}`}
        data-slide-dir={slideDir}
        onClick={event => event.stopPropagation()}
      >
        <div className="material-modal-top">
          <div key={`head-${step.id}`} className="mfg-modal-title-anim">
            <span className="eyebrow spectrum-eyebrow">
              STEP {step.num} OF {String(totalSteps).padStart(2, '0')} · {step.stageLabel.toUpperCase()}
              <i className="spectrum-line" aria-hidden="true" />
            </span>
            <h3 id={`step-modal-title-${step.id}`}>{step.title}</h3>
            <p className="modal-subtitle">{step.shortDesc}</p>
          </div>
          <div className="modal-top-actions">
            <button type="button" className="modal-nav-btn" onClick={onPrev} aria-label="Previous step">
              <ChevronLeft size={18} />
            </button>
            <button type="button" className="modal-nav-btn" onClick={onNext} aria-label="Next step">
              <ChevronRight size={18} />
            </button>
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close step details">
              <X size={20} />
            </button>
          </div>
        </div>

        <div className="material-modal-grid">
          <div key={`media-${step.id}`} className="material-modal-media mfg-modal-media-anim">
            <div className="modal-media-stage">
              <div className="modal-photo-stage mfg-modal-photo-anim">
                <StepPhoto key={step.img} src={step.img} alt={step.alt} />
                <div className="modal-media-caption">
                  <b>Stage {step.num} — {step.shortTitle}</b>
                  <span>{step.tolerance}</span>
                </div>
              </div>
            </div>

            <div className="modal-spec-strip mfg-modal-spec-strip">
              <div>
                <span>Primary equipment</span>
                <b>{step.equipment}</b>
              </div>
              <div>
                <span>Target tolerance</span>
                <b>{step.tolerance}</b>
              </div>
            </div>

            <div className="mfg-spec-box is-qc">
              <span>
                <ShieldCheck size={14} /> Stage exit checkpoint
              </span>
              <b>{step.checkpoint}</b>
            </div>
          </div>

          <div key={`body-${step.id}`} className="material-modal-body mfg-modal-body-anim">
            <div className="modal-section">
              <h4>What happens at this stage</h4>
              <p>{step.description}</p>
            </div>

            <div className="modal-section">
              <h4>Technical breakdown &amp; optical impact</h4>
              <div className="lens-effects-list">
                <div>
                  <b>How the process works</b>
                  <p>{step.mechanism}</p>
                </div>
                <div>
                  <b>Effect on vision clarity &amp; lens accuracy</b>
                  <p>{step.opticalImpact}</p>
                </div>
                <div>
                  <b>Lab controls &amp; defect prevention</b>
                  <p>{step.processControl}</p>
                </div>
              </div>
            </div>

            <div className="modal-fit-grid">
              <div>
                <h5>Process inputs &amp; setup</h5>
                <ul>
                  {step.controls.map(item => (
                    <li key={item}>
                      <Check size={14} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5>Quality checks performed</h5>
                <ul>
                  {step.checks.map(item => (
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
                onClick={onSyncSpotlight}
              >
                Open in stage viewer <ArrowUpRight size={14} />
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

const stageTabs = [
  { id: 'all', label: 'All 9 Steps' },
  { id: 'prep', label: '01–03 · Prep & Blocking' },
  { id: 'surfacing', label: '04–05 · Surfacing & Polish' },
  { id: 'finishing', label: '06–09 · Coating & QC' }
];

export default function ManufacturingPage({ initialStep = 0, onNavigateHome }) {
  const [activeIdx, setActiveIdx] = useState(() =>
    Math.min(manufacturingSteps.length - 1, Math.max(0, initialStep))
  );
  const [slideDir, setSlideDir] = useState('next');
  const [modalStepIdx, setModalStepIdx] = useState(null);
  const [modalSlideDir, setModalSlideDir] = useState('next');
  const [stageFilter, setStageFilter] = useState('all');

  useEffect(() => {
    setActiveIdx(Math.min(manufacturingSteps.length - 1, Math.max(0, initialStep)));
  }, [initialStep]);

  useEffect(() => {
    const targets = document.querySelectorAll('#manufacturing-page [data-mfg-reveal]');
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
  }, [stageFilter]);

  const activeStep = manufacturingSteps[activeIdx] || manufacturingSteps[0];
  const modalStep = modalStepIdx !== null ? manufacturingSteps[modalStepIdx] : null;

  const visibleSteps = useMemo(() => {
    if (stageFilter === 'all') return manufacturingSteps;
    return manufacturingSteps.filter(step => step.stage === stageFilter);
  }, [stageFilter]);

  const stepByDelta = (delta) => {
    setSlideDir(delta >= 0 ? 'next' : 'prev');
    setActiveIdx(idx => (idx + delta + manufacturingSteps.length) % manufacturingSteps.length);
  };

  const selectStepAt = (idx) => {
    if (idx === activeIdx) return;
    setSlideDir(idx > activeIdx ? 'next' : 'prev');
    setActiveIdx(idx);
  };

  const openStepModal = (idx) => {
    setSlideDir(idx >= activeIdx ? 'next' : 'prev');
    setModalSlideDir('next');
    setActiveIdx(idx);
    setModalStepIdx(idx);
  };

  const stepModalByDelta = (delta) => {
    setModalSlideDir(delta >= 0 ? 'next' : 'prev');
    setSlideDir(delta >= 0 ? 'next' : 'prev');
    setModalStepIdx(idx => {
      const next = (idx + delta + manufacturingSteps.length) % manufacturingSteps.length;
      setActiveIdx(next);
      return next;
    });
  };

  const syncModalToSpotlight = () => {
    if (modalStepIdx !== null) setActiveIdx(modalStepIdx);
    setModalStepIdx(null);
    const el = document.getElementById('mfg-spotlight');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="mfg-page" id="manufacturing-page">
      <section className="mfg-hero">
        <div className="shell mfg-hero-inner">
          <div className="mfg-breadcrumb-row">
            <button type="button" className="mfg-back-btn" onClick={() => onNavigateHome('')}>
              <ArrowLeft size={16} /> Back to CLARYX Home
            </button>
            <span className="eyebrow light spectrum-eyebrow">
              PRESCRIPTION LAB WORKFLOW<i className="spectrum-line" aria-hidden="true" />
            </span>
          </div>

          <div className="mfg-hero-grid">
            <div className="mfg-hero-copy">
              <h1>
                How a precision<br /><em>lens is made.</em>
              </h1>
              <p>
                Follow the complete nine-step journey inside an optical prescription laboratory —
                from raw semi-finished blank verification and CNC freeform surfacing through vacuum
                anti-reflective deposition, focimetry checks, and custom frame glazing.
              </p>
              <div className="mfg-hero-actions">
                <a className="button button-light" href="#mfg-all-steps">
                  View all 9 step images <ArrowRight size={16} />
                </a>
                <button
                  type="button"
                  className="button button-ghost"
                  onClick={() => onNavigateHome('#materials')}
                >
                  Compare substrates <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            <div className="mfg-hero-metrics">
              <article>
                <Cpu size={20} />
                <b>9 Controlled Stages</b>
                <small>End-to-end traceable digital Rx order to final eyewear dispatch</small>
              </article>
              <article>
                <SlidersHorizontal size={20} />
                <b>Micron Freeform Cut</b>
                <small>Diamond-point CNC back-surface geometry paired with compliant soft polishing</small>
              </article>
              <article>
                <Layers3 size={20} />
                <b>Multi-Layer Stack</b>
                <small>Primer, hard coat, vacuum AR interference layers &amp; hydrophobic topcoat</small>
              </article>
              <article>
                <ShieldCheck size={20} />
                <b>ISO-Aligned Checks</b>
                <small>Automated focimetry, stress polariscopy &amp; matched-pair verification</small>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="mfg-spotlight-section section-pad" id="mfg-spotlight">
        <div className="shell">
          <div className="mfg-section-head" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                INTERACTIVE WALKTHROUGH<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>Step-by-step lab stage viewer.</h2>
            </div>
            <div className="mfg-step-arrows" aria-label="Step controls">
              <button
                type="button"
                className="mfg-arrow-btn"
                onClick={() => stepByDelta(-1)}
                aria-label="Previous manufacturing step"
              >
                <ChevronLeft size={18} />
              </button>
              <span className="mfg-step-counter">
                Step {activeStep.num} / {manufacturingSteps.length.toString().padStart(2, '0')}
              </span>
              <button
                type="button"
                className="mfg-arrow-btn"
                onClick={() => stepByDelta(1)}
                aria-label="Next manufacturing step"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="mfg-stepper-rail" role="tablist" aria-label="Manufacturing process steps" data-mfg-reveal>
            {manufacturingSteps.map((step, idx) => (
              <button
                type="button"
                role="tab"
                key={step.id}
                aria-selected={idx === activeIdx}
                className={`mfg-step-pill ${idx === activeIdx ? 'is-active' : ''}`}
                onClick={() => selectStepAt(idx)}
              >
                <span>{step.num}</span>
                <b>{step.shortTitle}</b>
              </button>
            ))}
          </div>

          <article
            className="mfg-spotlight-card"
            aria-live="polite"
            data-mfg-reveal
            data-slide-dir={slideDir}
          >
            <div key={`media-${activeStep.id}`} className="mfg-spotlight-media mfg-spot-media-anim">
              <StepPhoto key={activeStep.img} src={activeStep.img} alt={activeStep.alt} />
              <div className="mfg-media-badge">
                <span>STEP {activeStep.num}</span>
                <small>{activeStep.stageLabel}</small>
              </div>
            </div>

            <div className="mfg-spotlight-body">
              <div key={`copy-${activeStep.id}`} className="mfg-spot-copy-anim">
                <span className="mfg-stage-chip">{activeStep.stageLabel}</span>
                <h3>{activeStep.title}</h3>
                <p className="mfg-spotlight-desc">{activeStep.description}</p>

                <div className="mfg-tech-specs">
                  <div className="mfg-spec-box">
                    <span>Primary equipment</span>
                    <b>{activeStep.equipment}</b>
                  </div>
                  <div className="mfg-spec-box">
                    <span>Key process parameters</span>
                    <b>{activeStep.inputs}</b>
                  </div>
                  <div className="mfg-spec-box is-qc">
                    <span>
                      <Check size={14} /> Verification gate
                    </span>
                    <b>{activeStep.checkpoint}</b>
                  </div>
                </div>
              </div>

              <div className="mfg-spotlight-footer">
                <button
                  type="button"
                  className="mfg-nav-link"
                  onClick={() => stepByDelta(-1)}
                >
                  <ArrowLeft size={15} /> Previous step
                </button>
                <button
                  type="button"
                  className="mfg-nav-link is-next"
                  onClick={() => stepByDelta(1)}
                >
                  Next step <ArrowRight size={15} />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="mfg-gallery-section section-pad" id="mfg-all-steps">
        <div className="shell">
          <div className="mfg-section-head" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                COMPLETE STEP IMAGES<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>Every stage, documented visually.</h2>
              <p className="mfg-subcopy">
                Click any stage card to open a detailed step breakdown explaining machine action,
                optical impact, and verification checks.
              </p>
            </div>
            <div className="mfg-filter-bar" role="group" aria-label="Filter manufacturing stages">
              {stageTabs.map(tab => {
                const count =
                  tab.id === 'all'
                    ? manufacturingSteps.length
                    : manufacturingSteps.filter(s => s.stage === tab.id).length;
                return (
                  <button
                    type="button"
                    key={tab.id}
                    className={`pill ${stageFilter === tab.id ? 'active' : ''}`}
                    onClick={() => setStageFilter(tab.id)}
                  >
                    <span>{tab.label}</span>
                    <small>{count}</small>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mfg-timeline-list" key={stageFilter}>
            {visibleSteps.map((step, listIdx) => {
              const globalIdx = manufacturingSteps.findIndex(item => item.id === step.id);
              const isSelected = globalIdx === activeIdx;
              return (
                <article
                  key={step.id}
                  id={`mfg-step-${step.num}`}
                  role="button"
                  tabIndex={0}
                  data-mfg-reveal
                  style={{ '--mfg-delay': `${Math.min(listIdx, 4) * 55}ms` }}
                  aria-label={`Open full details for step ${step.num}: ${step.title}`}
                  className={`mfg-step-row ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => openStepModal(globalIdx)}
                  onKeyDown={event => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      openStepModal(globalIdx);
                    }
                  }}
                >
                  <div className="mfg-row-photo">
                    <StepPhoto src={step.img} alt={step.alt} />
                    <span className="mfg-row-num">{step.num}</span>
                  </div>

                  <div className="mfg-row-content">
                    <div className="mfg-row-top">
                      <span className="mfg-stage-chip">{step.stageLabel}</span>
                      <span className="mfg-inspect-btn">
                        Explore step breakdown <ArrowUpRight size={14} />
                      </span>
                    </div>

                    <h3>
                      {step.num}. {step.title}
                    </h3>
                    <p>{step.description}</p>

                    <div className="mfg-row-meta">
                      <div>
                        <span>Equipment</span>
                        <b>{step.equipment}</b>
                      </div>
                      <div>
                        <span>Parameters</span>
                        <b>{step.inputs}</b>
                      </div>
                      <div>
                        <span>Quality Checkpoint</span>
                        <b>{step.checkpoint}</b>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mfg-upstream-section section-pad">
        <div className="shell">
          <div className="mfg-upstream-box" data-mfg-reveal>
            <div>
              <span className="eyebrow spectrum-eyebrow">
                SUPPLY CHAIN TRANSPARENCY<i className="spectrum-line" aria-hidden="true" />
              </span>
              <h2>Upstream blank casting vs. Rx lab surfacing.</h2>
              <p>
                Polycarbonate substrates are typically injection-moulded by raw blank producers,
                while CR-39, Trivex, and high-index thiourethane (MR-8 / 1.67 / 1.74) substrates are
                cast-polymerised in precision glass moulds. Prescription optical laboratories receive
                these blanks and execute the 9-stage custom surfacing, coating, and glazing sequence
                shown above.
              </p>
            </div>
            <div className="mfg-upstream-links">
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#materials')}
              >
                <span>01</span>
                <b>Explore Lens Substrates</b>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#coatings')}
              >
                <span>02</span>
                <b>Inspect Coating Stack Layers</b>
                <ArrowRight size={15} />
              </button>
              <button
                type="button"
                className="mfg-dest-btn"
                onClick={() => onNavigateHome('#quality')}
              >
                <span>03</span>
                <b>Review Quality Standards</b>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </section>
      {modalStep && (
        <StepDetailModal
          step={modalStep}
          slideDir={modalSlideDir}
          totalSteps={manufacturingSteps.length}
          onClose={() => setModalStepIdx(null)}
          onPrev={() => stepModalByDelta(-1)}
          onNext={() => stepModalByDelta(1)}
          onSyncSpotlight={syncModalToSpotlight}
        />
      )}
    </main>
  );
}
