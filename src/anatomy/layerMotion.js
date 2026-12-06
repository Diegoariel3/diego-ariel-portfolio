import gsap from 'gsap';

// Paused scores. Only the score whose playhead changes writes to the SVG.
export function createLayerScores(groups) {
  return groups.map((group, index) => {
    const parts = name => group.querySelectorAll(`[data-part="${name}"]`);
    const score = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    const fade = (name, from, start, duration, stagger = 0) =>
      score.fromTo(parts(name), { opacity: from }, { opacity: 1, duration, stagger }, start);
    const ink = (name, start, duration, stagger = 0) =>
      score.fromTo(parts(name), { attr: { 'stroke-dashoffset': 1 } },
        { attr: { 'stroke-dashoffset': 0 }, duration, stagger, ease: 'power1.inOut' }, start);
    const move = (name, from, to, start, duration) =>
      score.fromTo(parts(name), { attr: { transform: from } }, { attr: { transform: to }, duration }, start);
    switch (index) {
      case 0:
        fade('photo', .34, 0, .6);
        fade('headline', .12, .18, .48);
        move('headline', 'translate(0 8)', 'translate(0 0)', .18, .48);
        fade('action', .08, .49, .34);
        break;
      case 1:
        ink('trace', 0, .54, .07);
        ink('code', .27, .34, .09);
        break;
      case 2:
        move('monitor', 'translate(9 7)', 'translate(0 0)', 0, .45);
        move('tablet', 'translate(-42 0)', 'translate(0 0)', .13, .52);
        move('phone', 'translate(-68 7)', 'translate(0 0)', .3, .55);
        fade('tablet', .52, .13, .32);
        fade('phone', .25, .3, .36);
        break;
      case 3:
        fade('result', .23, 0, .3, .12);
        score.fromTo(parts('bar'), { scaleY: .15, transformOrigin: '50% 100%' },
          { scaleY: 1, duration: .54, stagger: .055 }, .04);
        ink('trend', .28, .66);
        break;
      case 4:
        fade('led', .14, 0, .23, .19);
        score.fromTo(parts('packet'), { attr: { 'stroke-dashoffset': .09 } },
          { attr: { 'stroke-dashoffset': -.91 }, duration: .93, ease: 'none' }, .1);
        break;
      case 5:
        ink('check', 0, .42);
        ink('dial', .16, .63);
        move('needle', 'rotate(-112 218 112)', 'rotate(0 218 112)', .18, .71);
        break;
    }
    return score;
  });
}
