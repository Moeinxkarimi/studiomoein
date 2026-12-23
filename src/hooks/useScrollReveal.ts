import { useEffect } from 'react';

const REVEAL_SELECTOR = [
  '.reveal-up',
  '.reveal-blur',
  '.reveal-scale',
  '.reveal-mask',
  '.reveal-left',
  '.reveal-right',
  '[data-reveal]',
].join(', ');

/**
 * Observes reveal elements on mount, route change, and dynamic filter updates
 * (via MutationObserver) so every section and filtered card animates smoothly
 * into view without ever staying stuck invisible.
 */
export function useScrollReveal(dependencyKey: string) {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealImmediately = (el: Element) => {
      el.classList.add('is-revealed');
    };

    const getTargets = (): Element[] =>
      Array.from(document.querySelectorAll(REVEAL_SELECTOR));

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      getTargets().forEach(revealImmediately);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealImmediately(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.04,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const observeElement = (el: Element, forceInitialCheck = false) => {
      if (el.classList.contains('is-revealed')) return;

      if (forceInitialCheck) {
        const rect = el.getBoundingClientRect();
        const inViewport = rect.top < window.innerHeight * 0.96 && rect.bottom > 0;
        if (inViewport) {
          requestAnimationFrame(() => {
            revealImmediately(el);
          });
          return;
        }
      }

      observer.observe(el);
    };

    // Initial scan after route renders
    const initTimer = window.setTimeout(() => {
      getTargets().forEach((el) => observeElement(el, true));
    }, 20);

    // Safety sweep during fast scrolling so no section stays hidden
    let scrollRaf = 0;
    const sweepVisible = () => {
      scrollRaf = 0;
      getTargets().forEach((el) => {
        if (el.classList.contains('is-revealed')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.98) {
          revealImmediately(el);
          observer.unobserve(el);
        }
      });
    };

    const onScroll = () => {
      if (!scrollRaf) {
        scrollRaf = window.requestAnimationFrame(sweepVisible);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    // Watch for dynamically added cards when tabs/filters/search change
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (!(node instanceof Element)) return;
          if (node.matches(REVEAL_SELECTOR)) {
            observeElement(node, true);
          }
          node.querySelectorAll(REVEAL_SELECTOR).forEach((child) => {
            observeElement(child, true);
          });
        });
      });
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
    });

    return () => {
      window.clearTimeout(initTimer);
      if (scrollRaf) window.cancelAnimationFrame(scrollRaf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [dependencyKey]);
}
