// Opsis landing: reveals and scroll-driven scenes. Nothing runs between scrolls.
(() => {
  const $ = id => document.getElementById(id);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  // Navigation turns solid once the page moves.
  const nav = $("nav");

  // Reveal on scroll.
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".rv").forEach(el => io.observe(el));
  // The hero comes in at once, without waiting for the observer.
  requestAnimationFrame(() => document.querySelectorAll("#hero .rv").forEach(el => { el.classList.add("in"); io.unobserve(el); }));

  // Crystals in a row, like the camera's.
  const LOOKS = [
    ["greenPhosphor", "Green Phosphor"], ["cinemaNeon", "Neon Narrative"], ["chrome64", "Chrome 64"],
    ["flamingoFade", "Flamingo Fade"], ["goldenMemory", "Golden Memory"], ["night800", "Night 800"],
    ["aeroIR", "Aero IR"], ["instantColor", "Instant Color"], ["cross1998", "Cross Process 1998"],
    ["roseChrome", "Rose Chrome"], ["pinhole", "Pinhole $1"], ["amber", "Amber"]
  ];
  const track = $("track"), lookName = $("lookName");
  const gems = LOOKS.map(([f, t]) => {
    const im = new Image(400, 400);
    im.src = `/assets/crystals/${f}.webp`; im.alt = `${t} crystal`; im.loading = "lazy"; im.decoding = "async";
    track.appendChild(im); return im;
  });

  // Statement, one word at a time.
  const st = $("statement");
  st.innerHTML = st.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(" ");
  const words = [...st.querySelectorAll(".w")];

  if (still) {
    words.forEach(w => w.classList.add("on"));
    const onScroll = () => nav.classList.toggle("solid", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return;
  }

  const hero = $("hero"), heroCopy = $("heroCopy"), heroCrystal = $("heroCrystal");
  const crystals = $("crystals"), props = $("props");
  const propImgs = [...$("propFrame").children], caps = [...$("propCaps").children];
  const risers = [...document.querySelectorAll("[data-rise]")];
  let vh = innerHeight, lastLook = -1, lastCap = -1;

  // Progress through a pinned scene: 0 when it pins, 1 when it lets go.
  const pinned = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - vh)); };
  const visible = el => { const r = el.getBoundingClientRect(); return r.bottom > -vh * .2 && r.top < vh * 1.2; };

  function render() {
    ticking = false;
    nav.classList.toggle("solid", scrollY > 8);

    // Hero: the crystal lifts and the copy fades as you leave.
    if (visible(hero)) {
      const p = clamp(scrollY / (vh * .9));
      heroCopy.style.transform = `translate3d(0, ${-p * 60}px, 0)`;
      heroCopy.style.opacity = 1 - p * 1.3;
      heroCrystal.style.transform = `translate3d(0, ${-p * 120}px, 0) scale(${1 + p * .18})`;
      heroCrystal.style.opacity = clamp(1 - p * 1.1);
    }

    // Crystals pass the centre; the one in the middle is the biggest.
    if (visible(crystals)) {
      const p = pinned(crystals), at = p * (gems.length - 1);
      const gap = gems[0].offsetWidth * .8;
      gems.forEach((g, i) => {
        const d = i - at, a = Math.abs(d), s = 1 - Math.min(a, 3) * .2;
        g.style.transform = `translate3d(calc(-50% + ${d * gap}px), calc(-50% + ${Math.min(a, 4) ** 2 * 6}px), 0) scale(${s})`;
        g.style.opacity = clamp(1 - a / 3.4);
        g.style.zIndex = 10 - Math.round(a);
      });
      const k = Math.round(at);
      if (k !== lastLook) { lastLook = k; lookName.textContent = LOOKS[k][1]; }
    }

    // Props, one after another.
    if (visible(props)) {
      const f = pinned(props) * (propImgs.length - 1);
      propImgs.forEach((im, i) => {
        const d = i - f, a = Math.abs(d);
        im.style.opacity = clamp(1 - a * 1.8);
        im.style.transform = `translate3d(${d * 80}px, 0, 0) scale(${1 - Math.min(a, 1) * .1})`;
      });
      const k = Math.round(f);
      if (k !== lastCap) { lastCap = k; caps.forEach((c, i) => c.classList.toggle("on", i === k)); }
    }

    // Phones rise into place.
    for (const ph of risers) {
      const r = ph.getBoundingClientRect(); if (r.bottom < 0 || r.top > vh) continue;
      const q = clamp((vh - r.top) / (vh * .9));
      const e = 1 - (1 - q) ** 3;
      ph.style.transform = `translate3d(0, ${(1 - e) * 90}px, 0) scale(${.88 + .12 * e})`;
    }

    // Statement brightens as it passes the middle of the screen.
    const sr = st.getBoundingClientRect();
    if (sr.bottom > 0 && sr.top < vh) for (const w of words) w.classList.toggle("on", w.getBoundingClientRect().top < vh * .6);
  }

  let ticking = false;
  const request = () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
  addEventListener("scroll", request, { passive: true });
  addEventListener("resize", () => { vh = innerHeight; request(); });
  render();
})();
