import React, { useCallback, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Assembly } from './Assembly';
import { createLayerScores } from './layerMotion';
import './anatomy.css';

const layers = [
  ['Diseño visual', 'Una primera impresión que transmite confianza y convierte visitantes en clientes'],
  ['Desarrollo y funcionalidades', 'Tecnología que transforma tus ideas en una experiencia funcional'],
  ['Diseño responsive', 'Tu negocio se ve increíble desde cualquier dispositivo'],
  ['Posicionamiento SEO', 'Una web preparada para que tus potenciales clientes puedan encontrarte'],
  ['Hosting y dominio', 'Tu negocio online, disponible las 24 horas'],
  ['Seguridad y rendimiento', 'Una experiencia rápida, segura y confiable'],
];
const count = layers.length;
const number = index => String(index + 1).padStart(2, '0');
const clamp = value => Math.min(1, Math.max(0, value));
const ease = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
// Longer copy gets a longer hold; consecutive chapters share a short handoff.
const stops = [.055, .2, .361, .502, .649, .777, .921];
const labels = ['Interfaz', 'Circuito', 'Pantallas', 'Índice', 'Red', 'Protección'];
const localTime = (p, i) => clamp((p - stops[i]) / (stops[i + 1] - stops[i]));
const readingPose = i => stops[i] + .72 * (stops[i + 1] - stops[i]);
const handoff = [.021, .025, .019, .023, .02];
const closeEnd = .958;
const origin = [290, 270];
const fasteners = [[199.44,187.76], [509.12,263.6], [92.08,274]];
const fixed = n => n.toFixed(2);

function attribute(node, name, value) {
  if (node.getAttribute(name) !== value) node.setAttribute(name, value);
}

// An extra opening travels down the stack to uncover the face being described.
function positions(progress) {
  const spread = ease((progress - .018) / .105) * (1 - ease((progress - .9) / (closeEnd - .9)));
  const focus = handoff.reduce((sum, half, i) =>
    sum + ease((progress - stops[i+1] + half) / (2 * half)), 0);
  const above = layers.map((_, i) => ease(focus - i));
  const mean = above.reduce((sum, n) => sum + n, 0) / count;
  return above.map((n, i) => {
    const emphasis = 1 - ease(Math.abs(i - focus));
    const lift = spread * emphasis;
    const scale = 1 + .045 * lift;
    return {
      x: (emphasis * 24 - n * 12) * spread + (1 - scale) * origin[0],
      y: (i - 2.5) * (11 + 26 * spread) + (mean - n) * 99 * spread + (1 - scale) * origin[1] + lift * 4,
      scale,
    };
  });
}

function ContactLink() {
  return <a className="anatomy-cta" href="#contacto">Construyamos tu sitio web <span aria-hidden="true">↗</span></a>;
}

export default function WebAnatomy({ scrollController }) {
  const section = useRef(null);
  const select = useRef(null);
  const controls = useRef([]);
  const [active, setActive] = useState(-1);
  const onSelect = useCallback(i => select.current?.(i), []);

  useLayoutEffect(() => {
    const el = section.current;
    const groups = [...el.querySelectorAll('.anatomy-slide')].reverse();
    const guides = el.querySelectorAll('.anatomy-guides path');
    const shadow = el.querySelector('.anatomy-shadow');
    const casts = groups.map(g => g.querySelector('.anatomy-cast'));
    const callout = el.querySelector('.anatomy-callout');
    const [leader, terminal, tag] = callout.children;
    const mm = gsap.matchMedia();
    mm.add({
      motion: '(prefers-reduced-motion: no-preference)',
      roomy: '(min-height: 610px)',
      all: 'all',
    }, ({ conditions }) => {
      const touring = conditions.motion && conditions.roomy;
      const scores = conditions.motion ? createLayerScores(groups) : [];
      const playheads = [];
      let last = null;
      const cursor = { p: readingPose(0) };
      let manualTween;
      function draw(p) {
        const index = p >= closeEnd ? count : Math.min(count - 1, stops.findLastIndex(start => p >= start));
        const coords = positions(p);
        coords.forEach(({x,y,scale}, i) => {
          attribute(groups[i], 'transform', `translate(${fixed(x)} ${fixed(y)}) scale(${scale.toFixed(4)})`);
          if (casts[i]) {
            const gap = y - coords[i-1].y;
            attribute(casts[i], 'opacity', fixed(.36 - .32 * ease((gap - 11) / 100)));
          }
          const fraction = localTime(p, i);
          const fill = (touring ? fraction : Number(i <= index)).toFixed(3);
          const style = controls.current[i].style;
          if (style.getPropertyValue('--fraction') !== fill) style.setProperty('--fraction', fill);
          // The closed cover is already a finished website before its reveal.
          const opening = i === 0 ? 1 - ease(p / stops[0]) : 0;
          const playhead = Math.max(opening, ease((fraction - .04) / .67));
          if (scores[i] && playheads[i] !== playhead) {
            scores[i].progress(playhead);
            playheads[i] = playhead;
          }
        });
        fasteners.forEach(([px,py], j) => {
          attribute(guides[j], 'd', coords.map(({x,y,scale}, i) => `${i ? 'L' : 'M'}${fixed(x+px*scale)} ${fixed(y+py*scale)}`).join(' '));
          attribute(guides[j], 'stroke-dashoffset', fixed(-p * 55));
        });
        const height = coords[5].y - coords[0].y;
        attribute(shadow, 'cy', fixed(395 + coords[5].y * .52));
        attribute(shadow, 'rx', fixed(205 + height * .19));
        attribute(shadow, 'opacity', fixed(.94 - height / 820));
        if (index >= 0 && index < count) {
          const {x,y,scale} = coords[index];
          const tipX = x + 77 * scale, tipY = y + 281 * scale;
          const endY = tipY + 31;
          const t = localTime(p, index);
          const reveal = touring ? ease(t / .12) * (1 - ease((t - .88) / .12)) : 1;
          attribute(terminal, 'cx', fixed(tipX));
          attribute(terminal, 'cy', fixed(tipY));
          attribute(leader, 'd', `M${fixed(tipX)} ${fixed(tipY)}h-12L35 ${fixed(endY)}H3`);
          attribute(leader, 'stroke-dashoffset', fixed(1 - reveal));
          attribute(tag, 'y', fixed(endY + 15));
          attribute(callout, 'opacity', fixed(reveal));
        } else attribute(callout, 'opacity', '0');
        if (last !== index) {
          last = index;
          tag.textContent = labels[index] ?? '';
          groups.forEach((group, i) => {
            group.classList.toggle('is-current', i === index);
            group.classList.toggle('is-muted', index >= 0 && index < count && i !== index);
          });
          setActive(index);
        }
      }
      let trigger;
      if (touring) {
        gsap.fromTo(el.querySelector('.anatomy-bench'), { y: 16, opacity: .68 }, {
          y: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 85%', end: 'top 6%', scrub: true },
        });
        trigger = ScrollTrigger.create({
          trigger: el, start: 'top top', end: 'bottom bottom',
          onRefresh: self => draw(self.progress), onUpdate: self => draw(self.progress),
        });
        draw(trigger.progress);
      } else {
        draw(cursor.p);
      }
      select.current = i => {
        const target = readingPose(i);
        if (!touring) {
          manualTween?.kill();
          if (conditions.motion) {
            manualTween = gsap.to(cursor, { p: target, duration: .42, ease: 'power2.inOut', onUpdate: () => draw(cursor.p) });
          } else draw(target);
          return;
        }
        const y = trigger.start + target * (trigger.end - trigger.start);
        if (scrollController.current) scrollController.current.scrollTo(y, { duration: .48, easing: t => 1 - (1-t)**3 });
        else window.scrollTo({ top: y, behavior: 'instant' });
      };
      return () => { select.current = null; manualTween?.kill(); trigger?.kill(); };
    }, el);
    // Vite mounts the home page after the browser's initial fragment lookup.
    let mounted = true;
    if (location.hash === '#anatomia' && window.scrollY === 0) {
      document.fonts.ready.then(() => {
        if (mounted && location.hash === '#anatomia' && window.scrollY === 0) {
          window.scrollTo({ top: el.getBoundingClientRect().top, behavior: 'instant' });
        }
      });
    }
    return () => { mounted = false; mm.revert(); };
  }, [scrollController]);

  function keyboard(event, index) {
    const next = { ArrowRight: (index+1)%count, ArrowLeft: (index+count-1)%count, Home: 0, End: count-1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    controls.current[next].focus({ preventScroll: true });
    onSelect(next);
  }

  const inspecting = active >= 0 && active < count;
  const complete = active === count;
  return <section className="anatomy" id="anatomia" aria-labelledby="anatomy-title" ref={section}>
    <a className="anatomy-skip" href="#contacto">Saltar al contacto</a>
    <div className="anatomy-pin section-pad">
      <div className="anatomy-layout">
        <header className="anatomy-intro">
          <p className="anatomy-label"><i aria-hidden="true"/>Mucho más que una página web</p>
          <h2 id="anatomy-title"><span className="line-mask"><span className="reveal-line">La anatomía</span></span>{' '}<span className="line-mask"><span className="reveal-line">de tu sitio web<span className="anatomy-period">.</span></span></span></h2>
          <p className="anatomy-subtitle">Cada detalle tiene un propósito. Descubrí todo lo que hace que tu negocio destaque en internet.</p>
        </header>
        <figure className="anatomy-bench">
          <figcaption><span>Vista isométrica</span><span>{inspecting ? `Capa ${number(active)} / 06` : 'Vista ensamblada'}</span></figcaption>
          <div className="anatomy-stage"><Assembly onSelect={onSelect}/></div>
          <span className="anatomy-scroll-cue" data-visible={inspecting} aria-hidden="true">Seguí deslizando <span>↓</span></span>
        </figure>
        <div className="anatomy-reader">
          <div className="anatomy-steps" role="group" aria-label="Elegir una capa">
            {layers.map(([name], i) => <button key={name} type="button" ref={node => { controls.current[i] = node; }}
              aria-pressed={active === i} aria-label={`Capa ${number(i)}. ${name}`}
              onClick={() => onSelect(i)} onKeyDown={e => keyboard(e,i)}>{number(i)}</button>)}
          </div>
          <div className="anatomy-readout">
            <p className="anatomy-hint" aria-hidden={active !== -1}><span aria-hidden="true">↓</span> Deslizá o elegí una capa para explorar.</p>
            {layers.map(([title, description], i) => <div className="anatomy-detail" aria-hidden={active !== i} key={title}>
              <h3>{title}</h3><p>{description}.</p>
            </div>)}
            <div className="anatomy-detail" aria-hidden={!complete} inert={!complete}>
              <p className="anatomy-finale">Seis capas. Una experiencia. Todo pensado para hacer crecer tu negocio.</p><ContactLink/>
            </div>
          </div>
          <span className="anatomy-announcement" role="status">{inspecting ? `${number(active)}. ${layers[active].join('. ')}.` : complete ? 'Recorrido completo. Construyamos tu sitio web.' : ''}</span>
        </div>
        <div className="anatomy-static-end"><p>Seis capas. Una experiencia. Todo pensado para hacer crecer tu negocio.</p><ContactLink/></div>
      </div>
    </div>
  </section>;
}
