(() => {
  const cfg = window.SURYA_CONFIG || {};
  const section = document.getElementById('story');
  const stopsRoot = document.getElementById('journeyStops');
  const path = document.getElementById('journeyRoadProgress');
  const traveller = document.getElementById('journeyTraveller');
  const halo = document.getElementById('journeyTravellerHalo');
  const avatarBack = document.querySelector('.journey-avatar-back');
  const avatarRing = document.querySelector('.journey-avatar-ring');
  const confettiRoot = document.getElementById('journeyConfetti');
  const dotsRoot = document.getElementById('journeyMilestoneDots');
  const label = document.getElementById('journeyProgressLabel');
  if (!section || !stopsRoot || !path || !traveller || !halo || !dotsRoot) return;

  const milestones = cfg.journey?.milestones || [];
  const ns = 'http://www.w3.org/2000/svg';
  const length = path.getTotalLength();
  const avatarSize = Number(cfg.journey?.avatarSize) || 62;
  const avatarHref = cfg.journey?.avatar || cfg.images?.journeyAvatar || 'assets/images/journey-avatar.png';
  traveller.setAttribute('href', avatarHref);
  traveller.setAttribute('width', avatarSize);
  traveller.setAttribute('height', avatarSize);
  const radius = avatarSize / 2;
  const clip = document.getElementById('journeyAvatarClip');
  if (clip) {
    const clipCircle = clip.firstElementChild;
    clipCircle?.setAttribute('r', String(radius));
  }
  [avatarBack, avatarRing].forEach(el => el?.setAttribute('r', String(radius + 1.5)));
  halo.setAttribute('r', String(radius + 7));

  path.style.strokeDasharray = String(length);
  path.style.strokeDashoffset = String(length);
  const positions = milestones.map((m, i) => (i / Math.max(1, milestones.length - 1)) * .94 + .03);
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const displayMilestones = [...milestones].reverse();
  stopsRoot.innerHTML = displayMilestones.map((m, displayIndex) => {
    const number = String(displayIndex + 1).padStart(2, '0');
    const originalIndex = milestones.length - 1 - displayIndex;
    return `<article class="journey-stop" data-stop="${originalIndex}"><span class="journey-stop-index">${number}</span><div><span class="journey-stop-year">${esc(m.period || m.year)}</span><h3>${esc(m.title)}</h3>${m.subtitle ? `<p class="journey-stop-subtitle">${esc(m.subtitle)}</p>` : ''}<p>${esc(m.description)}</p></div></article>`;
  }).join('');
  const stopEls = [...stopsRoot.querySelectorAll('.journey-stop')];
  positions.forEach((p, i) => {
    const pt = path.getPointAtLength(length * p);
    const c = document.createElementNS(ns, 'circle');
    c.setAttribute('cx', pt.x); c.setAttribute('cy', pt.y); c.setAttribute('r', '7');
    c.setAttribute('class', 'journey-stop-dot'); c.dataset.stop = i; dotsRoot.appendChild(c);
  });

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const confettiCfg = cfg.journey?.confetti || {};
  const palette = ['#F05A75','#F5B84B','#57BFA5','#8A55D7','#4C8ED9','#F18B45'];
  let previousActive = -1;
  function burstConfetti(x, y) {
    if (!confettiRoot || confettiCfg.enabled === false) return;
    const count = clamp(Number(confettiCfg.particles) || 12, 6, 24);
    for (let i = 0; i < count; i++) {
      const piece = document.createElementNS(ns, i % 3 === 0 ? 'circle' : 'rect');
      const angle = (Math.PI * 2 * i / count) - Math.PI / 2;
      const distance = 24 + (i % 4) * 7;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 8;
      piece.setAttribute('class', 'journey-confetti-piece');
      piece.setAttribute('fill', palette[i % palette.length]);
      if (piece.tagName.toLowerCase() === 'circle') {
        piece.setAttribute('cx', x); piece.setAttribute('cy', y); piece.setAttribute('r', i % 2 ? '3.2' : '4.2');
      } else {
        piece.setAttribute('x', x - 3); piece.setAttribute('y', y - 4);
        piece.setAttribute('width', '6'); piece.setAttribute('height', '8'); piece.setAttribute('rx', '1.5');
      }
      piece.style.setProperty('--confetti-x', `${dx}px`);
      piece.style.setProperty('--confetti-y', `${dy}px`);
      piece.style.animationDuration = `${clamp(Number(confettiCfg.durationMs) || 950, 500, 1800)}ms`;
      confettiRoot.appendChild(piece);
      setTimeout(() => piece.remove(), 1900);
    }
  }

  let ticking = false;
  function update() {
    ticking = false;
    const rect = section.getBoundingClientRect();
    const scrollable = Math.max(1, section.offsetHeight - innerHeight);
    const progress = clamp((-rect.top) / scrollable, 0, 1);
    const travelled = length * progress;
    path.style.strokeDashoffset = String(length - travelled);
    const point = path.getPointAtLength(travelled);
    const x = point.x - radius, y = point.y - radius;
    traveller.setAttribute('x', String(x)); traveller.setAttribute('y', String(y));
    // The clip circle must travel with the image; leaving it at the start hides the face.
    const clipCircle = clip?.firstElementChild;
    if (clipCircle) { clipCircle.setAttribute('cx', String(point.x)); clipCircle.setAttribute('cy', String(point.y)); }
    halo.setAttribute('cx', point.x); halo.setAttribute('cy', point.y);
    [avatarBack, avatarRing].forEach(el => { el?.setAttribute('cx', point.x); el?.setAttribute('cy', point.y); });
    const active = progress >= 0.999 ? milestones.length - 1 : Math.min(milestones.length - 1, Math.floor(progress * milestones.length));
    stopEls.forEach(el => el.classList.toggle('is-active', Number(el.dataset.stop) === active));
    [...dotsRoot.children].forEach((el, i) => el.classList.toggle('is-reached', progress >= positions[i]));
    if (active !== previousActive && previousActive !== -1) burstConfetti(point.x, point.y);
    previousActive = active;
    if (label) label.textContent = `${String(active + 1).padStart(2,'0')} / ${String(milestones.length).padStart(2,'0')}`;
  }
  function requestUpdate(){ if(!ticking){ticking=true;requestAnimationFrame(update);} }
  addEventListener('scroll', requestUpdate, {passive:true});
  addEventListener('resize', requestUpdate, {passive:true});
  update();
})();
