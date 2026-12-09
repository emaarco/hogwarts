// Click states for one prototype slide, designed on a 1920×1080 body.
// Elements with data-step="n" appear from step n on; <body data-current-step> lets CSS style other states.
// ?step=N opens the slide at step N, ?step=all at its last step.
(() => {
  const SLIDE_WIDTH = 1920;
  const SLIDE_HEIGHT = 1080;
  const isInsidePlayer = window.parent !== window;

  const style = document.createElement('style');
  style.textContent = `
    html { margin: 0; overflow: hidden; background: #000; }
    body { margin: 0; width: ${SLIDE_WIDTH}px; height: ${SLIDE_HEIGHT}px; overflow: hidden; transform-origin: top left; }
    body.is-ready [data-step] { transition: opacity 300ms ease; }
    [data-step].is-hidden { opacity: 0; pointer-events: none; }
  `;
  document.head.appendChild(style);

  const stepElements = () => [...document.querySelectorAll('[data-step]')];
  const stepCount = () => Math.max(0, ...stepElements().map((element) => Number(element.dataset.step) || 0));
  let currentStep = 0;

  function show(step) {
    currentStep = Math.min(Math.max(step, 0), stepCount());
    document.body.dataset.currentStep = String(currentStep);
    stepElements().forEach((element) => element.classList.toggle('is-hidden', Number(element.dataset.step) > currentStep));
  }

  function fitToViewport() {
    const scale = Math.min(window.innerWidth / SLIDE_WIDTH, window.innerHeight / SLIDE_HEIGHT);
    document.body.style.transform = `scale(${scale})`;
  }

  window.slideSteps = {
    count: stepCount,
    current: () => currentStep,
    next() {
      if (currentStep >= stepCount()) return false;
      show(currentStep + 1);
      return true;
    },
    previous() {
      if (currentStep <= 0) return false;
      show(currentStep - 1);
      return true;
    },
    showLast: () => show(stepCount()),
  };

  function handleKey(key) {
    if (['ArrowRight', ' ', 'PageDown'].includes(key)) window.slideSteps.next();
    if (['ArrowLeft', 'PageUp'].includes(key)) window.slideSteps.previous();
  }

  document.addEventListener('keydown', (event) => {
    if (isInsidePlayer) window.parent.postMessage({ sonorusKey: event.key }, '*');
    else handleKey(event.key);
  });

  document.addEventListener('click', (event) => {
    if (event.target.closest('a, button, input, select, textarea')) return;
    if (isInsidePlayer) window.parent.postMessage({ sonorusKey: 'ArrowRight' }, '*');
    else handleKey('ArrowRight');
  });

  function start() {
    const requestedStep = new URLSearchParams(window.location.search).get('step');
    show(requestedStep === 'all' ? stepCount() : Number(requestedStep) || 0);
    fitToViewport();
    window.addEventListener('resize', fitToViewport);
    requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add('is-ready')));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
