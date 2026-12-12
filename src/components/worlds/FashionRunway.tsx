import { useEffect, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '@/hooks/useScroll';

const looks = [
  {
    day: 'Monday',
    title: 'Utility / Transit',
    note: 'A technical shell, re-cut with sharper geometry and a flash of signal color.',
    detail: 'SHELL · MODULAR POCKETS · REFLECTIVE TRACE',
    image: '/world-fashion/look-01.png',
    alt: 'Androgynous model in a graphite utility shell and wide-leg trousers',
  },
  {
    day: 'Tuesday',
    title: 'Soft-tech / Layer',
    note: 'Soft knit meets a pocketed vest; a tiny hand-drawn graphic turns function personal.',
    detail: 'KNIT · TECH VEST · ORIGINAL PATCH',
    image: '/world-fashion/look-02.png',
    alt: 'Androgynous model in a grey knit and modular stone vest',
  },
  {
    day: 'Wednesday',
    title: 'Campus / Prep',
    note: 'Classic varsity proportions loosen up, finished with tonal botanical embroidery.',
    detail: 'VARSITY · TONAL EMBROIDERY · PLEATS',
    image: '/world-fashion/look-03.png',
    alt: 'Androgynous model in an embroidered dark varsity jacket and pleated trousers',
  },
  {
    day: 'Thursday',
    title: 'Skate / Graphic',
    note: 'Washed denim and an illustrated tee bring hand-made energy into the everyday.',
    detail: 'WASHED DENIM · HAND-DRAWN MARK · SILVER',
    image: '/world-fashion/look-04.png',
    alt: 'Androgynous model in a graphic tee and washed oversized denim',
  },
  {
    day: 'Friday',
    title: 'Sculpted / Tailoring',
    note: 'A curved, detachable panel changes the blazer silhouette in one deliberate move.',
    detail: 'DOUBLE-BREASTED · REMOVABLE PANEL · DRAPE',
    image: '/world-fashion/look-05.png',
    alt: 'Androgynous model in sculptural charcoal tailoring with a curved shoulder panel',
  },
  {
    day: 'Saturday',
    title: 'Sport / Luxe',
    note: 'Trackwear proportions, elevated through clean piping, texture, and a compact sling.',
    detail: 'TRACK JACKET · FINE PIPING · CROSSBODY',
    image: '/world-fashion/look-06.png',
    alt: 'Androgynous model in a deep green track jacket and technical layers',
  },
  {
    day: 'Sunday',
    title: 'Vintage / Repair',
    note: 'Visible mending and a painted patch give familiar layers a second-life character.',
    detail: 'REWORKED DENIM · VISIBLE MENDING · SOFT LAYERS',
    image: '/world-fashion/look-07.png',
    alt: 'Androgynous model in a mended charcoal denim jacket and relaxed layers',
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function FashionRunway() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const reducedMotion = useReducedMotion();
  const activeLook = looks[activeIndex];

  useEffect(() => {
    let frame = 0;
    const updateFromScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const track = trackRef.current;
        if (!track) return;
        const bounds = track.getBoundingClientRect();
        const sticky = track.querySelector('.fashion-runway-sticky');
        const travel = track.offsetHeight - (sticky?.clientHeight ?? window.innerHeight);
        const progress = travel > 0 ? clamp(-bounds.top / travel, 0, 1) : 0;
        setActiveIndex(Math.min(looks.length - 1, Math.round(progress * (looks.length - 1))));
      });
    };

    window.addEventListener('scroll', updateFromScroll, { passive: true });
    window.addEventListener('resize', updateFromScroll);
    updateFromScroll();
    return () => {
      window.removeEventListener('scroll', updateFromScroll);
      window.removeEventListener('resize', updateFromScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  const showLook = (index: number) => {
    const nextIndex = clamp(index, 0, looks.length - 1);
    setActiveIndex(nextIndex);
    const track = trackRef.current;
    if (!track) return;
    const bounds = track.getBoundingClientRect();
    const sticky = track.querySelector('.fashion-runway-sticky');
    const travel = track.offsetHeight - (sticky?.clientHeight ?? window.innerHeight);
    const top = window.scrollY + bounds.top + (nextIndex / (looks.length - 1)) * travel;
    window.scrollTo({ top, behavior: reducedMotion ? 'instant' : 'smooth' });
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      showLook(activeIndex + 1);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showLook(activeIndex - 1);
    }
  };

  return (
    <div className="fashion-runway">
      <div className="fashion-runway-intro">
        <div>
          <p className="fashion-runway-kicker"><span /> Seven looks / one evolving silhouette</p>
          <h3>Wear the <em>idea.</em></h3>
        </div>
        <p className="fashion-runway-intro-copy">
          Original styling studies, built one layer at a time. Scroll to move through the week, or
          choose a day to bring each look into focus.
        </p>
      </div>

      <div
        ref={trackRef}
        className="fashion-runway-track"
        style={{ height: `${looks.length * 68}vh` }}
      >
        <div className="fashion-runway-sticky">
          <div
            className="fashion-runway-stage"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            role="region"
            aria-label="Seven-day fashion runway. Use left and right arrow keys to change the look."
            style={{ '--motion-duration': reducedMotion ? '0ms' : '850ms' } as CSSProperties}
          >
            <div className="fashion-runway-side fashion-runway-side-left" aria-live="polite">
              <span className="fashion-runway-overline">{activeLook.day} / 0{activeIndex + 1}</span>
              <h4>{activeLook.title}</h4>
              <p>{activeLook.note}</p>
              <span className="fashion-runway-detail">{activeLook.detail}</span>
            </div>

            <div className="fashion-model-stage" aria-label="Outfit lookbook">
              <div className="fashion-model-halo" aria-hidden="true" />
              <div className="fashion-model-ground" aria-hidden="true" />
              {looks.map((look, index) => {
                const relative = index - activeIndex;
                return (
                  <div
                    className="fashion-model-frame"
                    data-active={index === activeIndex}
                    data-side={relative < 0 ? 'left' : relative > 0 ? 'right' : 'center'}
                    aria-hidden={index !== activeIndex}
                    key={look.image}
                    style={{
                      '--runway-x': `${relative * 46}%`,
                      '--runway-turn': `${relative * -12}deg`,
                      opacity: index === activeIndex ? 1 : 0,
                      zIndex: looks.length - Math.abs(relative),
                      transform: `translate3d(${relative * 46}%, 0, ${relative === 0 ? 60 : -100}px) rotateY(${relative * -12}deg) scale(${relative === 0 ? 1 : 0.84})`,
                    } as CSSProperties}
                  >
                    <img
                      src={look.image}
                      alt={index === activeIndex ? look.alt : ''}
                      loading={index < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </div>
                );
              })}
              <span className="fashion-model-caption">AI × FASHION / LOOK STUDY</span>
            </div>

            <div className="fashion-runway-side fashion-runway-side-right">
              <span className="fashion-runway-overline">{String(activeIndex + 1).padStart(2, '0')} — 07</span>
              <p className="fashion-runway-side-label">Details, not decoration.</p>
              <div className="fashion-runway-line" aria-hidden="true"><i /></div>
              <p className="fashion-runway-side-small">Silhouette / surface / small interventions</p>
            </div>

            <div className="fashion-runway-scroll-hint" aria-hidden="true">
              <ArrowDown size={14} strokeWidth={1.5} /> Scroll to transform
            </div>
          </div>

          <div className="fashion-look-rail-wrap">
            <div className="fashion-look-rail" role="group" aria-label="Choose an outfit by day">
              {looks.map((look, index) => (
                <button
                  key={look.day}
                  type="button"
                  className="fashion-look-tab"
                  aria-pressed={index === activeIndex}
                  onClick={() => showLook(index)}
                >
                  <span className="fashion-look-tab-day">{look.day.slice(0, 3)}</span>
                  <span className="fashion-look-tab-name">{look.title.split(' / ')[0]}</span>
                  <span className="fashion-look-tab-progress" aria-hidden="true" />
                </button>
              ))}
            </div>
            <div className="fashion-runway-arrows" aria-label="Runway controls">
              <button type="button" onClick={() => showLook(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous outfit">
                <ArrowLeft size={15} />
              </button>
              <button type="button" onClick={() => showLook(activeIndex + 1)} disabled={activeIndex === looks.length - 1} aria-label="Next outfit">
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <p className="fashion-runway-footnote">
        <span>CONCEPT LOOKS / NOT COMMERCIAL GARMENTS</span>
        <span>SCROLL OR SELECT A DAY TO EXPLORE</span>
      </p>
    </div>
  );
}
