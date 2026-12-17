type Layer = { node: HTMLDivElement; parent: HTMLElement; strength: number };

const layers = new Set<Layer>();
const visible = new Set<Layer>();
let observer: IntersectionObserver | undefined;
let preference: MediaQueryList | undefined;
let frame = 0;

function render() {
  frame = 0;
  if (!preference?.matches) return;
  const height = window.innerHeight;
  const updates = Array.from(visible, (layer) => {
    const rect = layer.parent.getBoundingClientRect();
    const limit = rect.height * 0.065;
    const distance = Math.max(-limit, Math.min(limit, (height / 2 - rect.top - rect.height / 2) * layer.strength));
    return { layer, distance };
  });
  for (const { layer, distance } of updates) {
    layer.node.style.transform = `translate3d(0, ${distance}px, 0)`;
  }
}

function schedule() {
  if (preference?.matches && visible.size && !frame) frame = requestAnimationFrame(render);
}

function changePreference() {
  if (preference?.matches) {
    schedule();
  } else {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const layer of layers) layer.node.style.transform = "";
  }
}

export function registerParallax(node: HTMLDivElement, strength: number) {
  const parent = node.parentElement;
  if (!parent || !("IntersectionObserver" in window)) return;
  const layer = { node, parent, strength };
  layers.add(layer);
  if (!observer) {
    preference = window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)");
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        for (const candidate of layers) {
          if (candidate.parent !== entry.target) continue;
          if (entry.isIntersecting) visible.add(candidate);
          else visible.delete(candidate);
        }
      }
      schedule();
    });
    preference.addEventListener("change", changePreference);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
  }
  observer.observe(parent);
  return () => {
    layers.delete(layer);
    visible.delete(layer);
    if (![...layers].some((candidate) => candidate.parent === parent)) observer?.unobserve(parent);
    node.style.transform = "";
    if (!layers.size) {
      observer?.disconnect();
      observer = undefined;
      preference?.removeEventListener("change", changePreference);
      preference = undefined;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
}
