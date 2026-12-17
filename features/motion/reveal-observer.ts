type RevealCallback = () => void;

const callbacks = new Map<Element, RevealCallback>();
let observer: IntersectionObserver | undefined;

export function observeReveal(element: HTMLElement, callback: RevealCallback) {
  if (!observer) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const reveal = callbacks.get(entry.target);
        callbacks.delete(entry.target);
        observer?.unobserve(entry.target);
        reveal?.();
      }
    }, { threshold: 0.02 });
  }
  callbacks.set(element, callback);
  observer.observe(element);
  return () => {
    callbacks.delete(element);
    observer?.unobserve(element);
    if (!callbacks.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };
}
