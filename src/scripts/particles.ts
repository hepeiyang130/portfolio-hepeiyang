/**
 * 首屏粒子背景：基于 @tsparticles/basic（约 30KB gzip），动态 import 拆成独立 chunk
 * 只在首屏可见时运行，滚出视口自动暂停
 */
export async function mountParticles(containerId: string, observeEl: HTMLElement) {
  const [{ tsParticles }, { loadBasic }, { loadInteractivityPlugin }, { loadParticlesLinksInteraction }, { loadExternalGrabInteraction }, { loadExternalPushInteraction }] = await Promise.all([
    import('@tsparticles/engine'),
    import('@tsparticles/basic'),
    import('@tsparticles/plugin-interactivity'),
    import('@tsparticles/interaction-particles-links'),
    import('@tsparticles/interaction-external-grab'),
    import('@tsparticles/interaction-external-push'),
  ]);
  await loadBasic(tsParticles);
  await loadInteractivityPlugin(tsParticles);
  await Promise.all([
    loadParticlesLinksInteraction(tsParticles),
    loadExternalGrabInteraction(tsParticles),
    loadExternalPushInteraction(tsParticles),
  ]);

  const isMobile = window.matchMedia('(max-width: 767px)').matches;

  const container = await tsParticles.load({
    id: containerId,
    options: {
      fullScreen: { enable: false },
      fpsLimit: 60,
      detectRetina: true,
      background: { color: 'transparent' },
      particles: {
        number: { value: isMobile ? 36 : 80, density: { enable: true } },
        color: { value: ['#f5f1ea', '#c9913d', '#e0674f', '#2f8f83'] },
        opacity: { value: { min: 0.15, max: 0.7 } },
        size: { value: { min: 0.6, max: 2.4 } },
        move: { enable: true, speed: 0.35, direction: 'none', random: true, outModes: { default: 'out' } },
        links: { enable: !isMobile, distance: 130, color: '#c9913d', opacity: 0.14, width: 1 },
      },
      interactivity: {
        events: {
          onHover: { enable: !isMobile, mode: 'grab' },
          onClick: { enable: true, mode: 'push' },
        },
        modes: {
          grab: { distance: 170, links: { opacity: 0.45, color: '#e0674f' } },
          push: { quantity: 3 },
        },
      },
    },
  });

  if (!container) return;

  // 首屏不可见时暂停，回到视口再播放
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) container.play();
    else container.pause();
  }).observe(observeEl);
}
