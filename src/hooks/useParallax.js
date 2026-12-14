import { useEffect } from 'react';

export function useParallax() {
  useEffect(() => {
    const layers = [
      document.querySelector('#home .hero-inner'),
      ...document.querySelectorAll(
        '#about .section-inner, #experience .section-inner, #projects .section-inner, #contact .section-inner'
      ),
    ].filter(Boolean);

    if (!layers.length || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    let frame = null;

    const updateLayers = () => {
      frame = null;
      const viewportHeight = window.innerHeight || 1;

      layers.forEach((layer) => {
        const section = layer.closest('.section');
        if (!section) return;

        const rect = section.getBoundingClientRect();
        const sectionCenter = rect.top + rect.height / 2;
        const viewportCenter = viewportHeight / 2;
        const distance = (sectionCenter - viewportCenter) / viewportHeight;
        const offset = Math.max(-36, Math.min(36, distance * -28));

        layer.style.setProperty('--parallax-y', `${offset}px`);
      });
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = requestAnimationFrame(updateLayers);
    };

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);
}
