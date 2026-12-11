const REVEAL_SELECTOR = "[data-reveal], [data-stagger]";
const STAGGER_STEP_MS = 75;
const MAX_STAGGER_INDEX = 4;

export function initScrollReveal(): void {
  const elements = document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR);
  if (!elements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);

      visible.forEach((entry, index) => {
        const el = entry.target as HTMLElement;
        if (index > 0 && !el.style.getPropertyValue("--reveal-delay")) {
          const delay = Math.min(index, MAX_STAGGER_INDEX) * STAGGER_STEP_MS;
          el.style.setProperty("--reveal-delay", `${delay}ms`);
        }
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -6% 0px",
    },
  );

  elements.forEach((el) => observer.observe(el));
}
