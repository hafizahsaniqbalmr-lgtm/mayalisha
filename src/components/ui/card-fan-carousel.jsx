import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import "./card-fan-carousel.css";

const MAX_VISIBLE = 7;
const HALF = 3;
const FAN_POSITIONS = [
  { rot: -21, scale: .7756, x: -30, y: 7.3, zIndex: 1 },
  { rot: -14, scale: .8498, x: -22, y: 4, zIndex: 2 },
  { rot: -7, scale: .9346, x: -11, y: 1.3, zIndex: 3 },
  { rot: 0, scale: 1, x: 0, y: 0, zIndex: 10 },
  { rot: 7, scale: .9346, x: 11, y: 1.3, zIndex: 3 },
  { rot: 14, scale: .8498, x: 22, y: 4, zIndex: 2 },
  { rot: 21, scale: .7756, x: 30, y: 7.3, zIndex: 1 },
];
const responsive = width => width < 480 ? .28 : width < 640 ? .38 : width < 768 ? .5 : width < 1024 ? .75 : 1;
const heightScale = width => {
  const ideal = width < 480 ? 352 : width < 640 ? 416 : width < 768 ? 448 : width < 1024 ? 544 : 608;
  return Math.min(1, window.innerHeight * .7 / ideal);
};
const slotConfig = (count, slot) => {
  if (count >= MAX_VISIBLE) return FAN_POSITIONS[slot];
  const center = count >> 1;
  const distance = count > 1 ? (slot - center) / center : 0;
  const abs = Math.abs(distance);
  return { rot: distance * 21, scale: 1 - .2244 * abs * abs, x: distance * 30, y: abs * abs * 7.3, zIndex: 10 - Math.abs(slot - center) };
};

export default function SocialCards({ cards = [], onCardClick }) {
  const containerRef = useRef(null);
  const animating = useRef(false);
  const entered = useRef(false);
  const direction = useRef(null);
  const previous = useRef(new Set());
  const touchStartX = useRef(null);
  const suppressClick = useRef(false);
  const [center, setCenter] = useState(Math.min(HALF, Math.max(0, cards.length >> 1)));
  const total = cards.length;
  const paginate = total > MAX_VISIBLE;


  const visibleMap = useCallback(index => {
    const map = new Map();
    const visibleCount = Math.min(MAX_VISIBLE, total);
    const middle = visibleCount >> 1;
    for (let slot = 0; slot < visibleCount; slot++) map.set((index + slot - middle + total) % total, slot);
    return map;
  }, [cards, paginate, total]);

  const cycle = useCallback(dir => {
    if (animating.current || total < 2) return;
    animating.current = true;
    direction.current = dir;
    setCenter(v => (v + (dir === "right" ? 1 : total - 1)) % total);
  }, [paginate, total]);

  // Hands-free carousel: advance automatically after each transition settles.
  useEffect(() => {
    if (total < 2 || !entered.current) return;
    const timer = window.setTimeout(() => cycle("right"), 2600);
    return () => window.clearTimeout(timer);
  }, [center, total, cycle]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !total) return;
    const elements = Array.from(container.querySelectorAll(".fan-card"));
    const map = visibleMap(center);
    const first = !entered.current;
    const mult = responsive(window.innerWidth);
    const hm = heightScale(window.innerWidth);
    const count = Math.min(MAX_VISIBLE, total);
    const config = slot => slotConfig(count, slot);
    let completed = 0;
    const visibleCount = map.size;
    const done = () => {
      if (++completed >= visibleCount) {
        animating.current = false;
        if (first) entered.current = true;
      }
    };

    elements.forEach((el, index) => {
      const slot = map.get(index);
      const wasVisible = previous.current.has(index);
      if (slot !== undefined) {
        const p = config(slot);
        const target = { xPercent: -50, yPercent: -50, x: p.x * mult + "rem", y: p.y * hm + "rem", rotation: p.rot, scale: p.scale, opacity: 1, zIndex: p.zIndex };
        if (first) {
          gsap.set(el, { xPercent: -50, yPercent: -50, x: 0, y: 12 * hm + "rem", rotation: 0, scale: .5, opacity: 0 });
          gsap.to(el, { ...target, duration: 1.15, ease: "elastic.out(1.05,.78)", delay: .16 + slot * .055, onComplete: done });
        } else if (!wasVisible) {
          const x = direction.current === "right" ? 40 : -40;
          gsap.set(el, { xPercent: -50, yPercent: -50, x: x + "rem", y: p.y * hm + "rem", rotation: x > 0 ? 30 : -30, scale: .5, opacity: 0 });
          gsap.to(el, { ...target, duration: .58, ease: "power2.out", onComplete: done });
        } else gsap.to(el, { ...target, duration: .5, ease: "power2.out", onComplete: done });
      } else if (wasVisible) {
        const x = direction.current === "right" ? -40 : 40;
        gsap.to(el, { x: x + "rem", opacity: 0, scale: .5, rotation: x > 0 ? 30 : -30, duration: .38, ease: "power2.in", zIndex: 0 });
      } else if (first) gsap.set(el, { opacity: 0, scale: .3, xPercent: -50, yPercent: -50, x: 0, y: 0, zIndex: 0 });
    });
    previous.current = new Set(map.keys());

    const entries = elements.map((el, i) => ({ el, slot: map.get(i) })).filter(x => x.slot !== undefined).sort((a, b) => a.slot - b.slot);
    let activeSlot = null;
    let leaveTimer;
    const middle = entries.length >> 1;
    const hoverLayout = slot => entries.forEach(({ el, slot: s }) => {
      const p = config(s);
      let x = p.x * responsive(window.innerWidth), y = p.y * heightScale(window.innerWidth), rot = p.rot, scale = p.scale, delay = 0;
      if (slot !== null) {
        const distance = Math.abs(s - slot);
        delay = distance * .02;
        if (s === slot) { y -= 2.5 * heightScale(window.innerWidth); scale *= 1.08; }
        else {
          const normalized = middle > 0 ? (s - middle) / middle : 0;
          const push = 8 * (1 - Math.abs(normalized)) * (1 + .2 * Math.max(0, 3 - distance));
          if (s < slot) { x -= push * responsive(window.innerWidth); rot -= 3 / (distance + 1); }
          else { x += push * responsive(window.innerWidth); rot += 3 / (distance + 1); }
        }
      } else delay = Math.abs(s - middle) * .02;
      gsap.to(el, { xPercent: -50, yPercent: -50, x: x + "rem", y: y + "rem", rotation: rot, scale, duration: .5, delay, ease: "elastic.out(1,.75)", overwrite: "auto" });
      gsap.set(el, { zIndex: p.zIndex });
    });
    const handlers = entries.map(({ el, slot }) => {
      const handler = () => {
        if (animating.current) return;
        clearTimeout(leaveTimer);
        if (activeSlot !== slot) { activeSlot = slot; hoverLayout(slot); }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });
    const leave = () => {
      if (animating.current) return;
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => { activeSlot = null; hoverLayout(null); }, 50);
    };
    const resize = () => { if (!animating.current) hoverLayout(activeSlot); };
    container.addEventListener("mouseleave", leave);
    window.addEventListener("resize", resize);
    return () => {
      handlers.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler));
      container.removeEventListener("mouseleave", leave);
      window.removeEventListener("resize", resize);
      clearTimeout(leaveTimer);
      elements.forEach(el => gsap.killTweensOf(el));
    };
  }, [center, total, visibleMap, paginate]);

  if (!total) return null;
  return <section className="mayalisha-fan-section" aria-label="Featured products">
    <div className="fan-heading"><span>THE MAYALISHA EDIT</span><h2>Find your <em>favourite.</em></h2><p>A closer look at pieces worth discovering.</p><small className="fan-swipe-hint">AUTOMATICALLY EXPLORING · SIT BACK & ENJOY</small></div>
    <div className="fan-stage-wrap"><div ref={containerRef} className="fan-layout" onTouchStart={e => { touchStartX.current = e.touches[0].clientX; }} onTouchEnd={e => { if (touchStartX.current === null) return; const delta = e.changedTouches[0].clientX - touchStartX.current; touchStartX.current = null; if (Math.abs(delta) > 35) { suppressClick.current = true; cycle(delta < 0 ? "right" : "left"); } }}>
      {cards.map((card, index) => <button type="button" key={card.id ?? index} className="fan-card" aria-label={"View " + (card.alt || "featured product")} onClick={() => { if (suppressClick.current) { suppressClick.current = false; return; } onCardClick?.(card.product); }}>
        <span className="fan-card-image"><img src={card.imgUrl} loading="lazy" alt={card.alt || "MAYALISHA product"} onError={e => { e.currentTarget.onerror = null; e.currentTarget.src = "/product-placeholder.svg"; }}/></span>
        <span className="fan-card-caption">{card.alt}</span>
      </button>)}
    </div></div>
  </section>;
}
