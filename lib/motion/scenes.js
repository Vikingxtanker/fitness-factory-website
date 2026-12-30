// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
// Fitness Factory renders the reference week schedule (#week), faq and contact scenes;
// absent sections are skipped so the remaining scenes still run cleanly.
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:week
  motionKit.scene('week', () => {
    const section = document.getElementById('week');
    if (!section) return;
    const stage = section.querySelector('.wk-stage');
    const view = section.querySelector('.wk-view');
    const track = section.querySelector('.wk-track');
    if (!stage || !view || !track) return;
    section.setAttribute('data-scrubbed', '');
    motionKit.measure(() => {
      const pad = parseFloat(getComputedStyle(view).paddingLeft) || 0;
      const distance = Math.max(0, track.offsetWidth - (view.clientWidth - pad * 2));
      motionKit.set(section, { '--week-distance': `${distance}px`, '--wk-height': `${stage.offsetHeight + distance}px` });
    });
    const leaning = () => Math.atan(new DOMMatrixReadOnly(getComputedStyle(track).transform).c) * 180 / Math.PI;
    let last = null, lean = null;
    motionKit.track(section, 'top 0%', 'bottom 100%', progress => {
      const now = performance.now(), y = scrollY;
      if (last && progress !== last.progress && now > last.now) {
        const velocity = (y - last.y) / (now - last.now) * 1000;
        const to = Math.max(-9, Math.min(9, velocity / -260)), from = leaning();
        lean?.cancel();
        lean = track.animate([
          { transform: `skewX(${from}deg)`, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' },
          { transform: `skewX(${from + (to - from) * 0.673}deg)`, offset: 0.237, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' },
          { transform: 'skewX(0deg)' }
        ], { duration: 590 });
      }
      last = { now, y, progress };
    });
  });

  // scene-script:faq
  motionKit.scene('faq', () => {
    const section = document.getElementById('faq');
    const rail = section?.querySelector('.fq-rail');
    const ball = section?.querySelector('.fq-ball');
    if (!rail || !ball) return;
    motionKit.measure(() => {
      const travel = Math.max(0, rail.clientHeight - ball.offsetHeight);
      motionKit.set(ball, { '--faq-travel': `${travel}px`, '--faq-turn': `${travel / (Math.PI * ball.offsetWidth) * 360}deg` });
    });
  });

  // scene-script:contact
  motionKit.scene('contact', () => {
    const run = document.querySelector('#contact .ct-run');
    const title = run?.querySelector('.ct-title');
    if (!run || !title) return;
    motionKit.measure(() => motionKit.set(run, { '--contact-travel': `${title.offsetWidth - run.clientWidth}px`, '--contact-line': title.offsetWidth / run.clientWidth }));
  });
}
