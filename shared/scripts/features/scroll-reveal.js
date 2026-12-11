(() => {
  "use strict";

  const INITIAL_REVEAL_TIMEOUT_MS = 1200;

  const revealTargets = Array.from(
    document.querySelectorAll(
      "main h1, main h2, main .interactive-card, main [data-glossary-entry], main .markdown-content > *, main > section p, main > div > div:first-child > p, main [data-reveal]",
    ),
  ).filter(
    (target) =>
      !target.parentElement.closest(
        ".interactive-card, [data-glossary-entry], [data-reveal]",
      ),
  );
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (
    !revealTargets.length ||
    prefersReducedMotion ||
    !("IntersectionObserver" in window)
  ) {
    return;
  }

  const introTargets = new Set(document.querySelectorAll("main h1"));

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !introTargets.has(entry.target)) {
          entry.target.classList.add("is-revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 },
  );

  const markRevealTarget = (target) => {
    if (target.classList.contains("site-reveal-target")) {
      return false;
    }

    target.classList.add("site-reveal-target");

    return true;
  };

  const observeRevealTarget = (target) => {
    if (markRevealTarget(target)) {
      revealObserver.observe(target);
    }
  };

  const waitForPageReady = () =>
    new Promise((resolve) => {
      const resolveAfterPaint = () => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      };

      if (document.readyState === "complete") {
        resolveAfterPaint();

        return;
      }

      window.addEventListener("load", resolveAfterPaint, { once: true });
      window.setTimeout(resolveAfterPaint, INITIAL_REVEAL_TIMEOUT_MS);
    });

  document.documentElement.classList.add("site-reveal-enabled");
  revealTargets.forEach(markRevealTarget);

  waitForPageReady().then(() => {
    revealTargets.forEach((target) => revealObserver.observe(target));

    introTargets.forEach((target, index) => {
      window.setTimeout(
        () => {
          target.classList.add("is-revealed");
          revealObserver.unobserve(target);
        },
        120 + index * 150,
      );
    });
  });

  const markdownObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((addedNode) => {
        if (
          !(addedNode instanceof Element) ||
          !addedNode.matches(".markdown-content > *")
        ) {
          return;
        }

        observeRevealTarget(addedNode);
      });
    });
  });

  document.querySelectorAll("main .markdown-content").forEach((container) => {
    markdownObserver.observe(container, { childList: true, subtree: true });
  });
})();
