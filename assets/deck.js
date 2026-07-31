(function () {
  const slides = Array.from(document.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('dots');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const curNum = document.getElementById('curNum');
  const totalNum = document.getElementById('totalNum');
  let i = 0;

  totalNum.textContent = slides.length;
  slides.forEach((_, idx) => {
    const d = document.createElement('button');
    d.className = 'dot';
    d.setAttribute('aria-label', 'Go to slide ' + (idx + 1));
    d.addEventListener('click', () => go(idx));
    dotsWrap.appendChild(d);
  });
  const dots = Array.from(dotsWrap.children);

  function go(idx) {
    if (idx < 0 || idx >= slides.length) return;
    slides[i].classList.remove('active');
    dots[i].classList.remove('active');
    i = idx;
    slides[i].classList.add('active');
    dots[i].classList.add('active');
    slides[i].scrollTop = 0;
    curNum.textContent = i + 1;
    prevBtn.disabled = i === 0;
    nextBtn.disabled = i === slides.length - 1;
  }

  prevBtn.addEventListener('click', () => go(i - 1));
  nextBtn.addEventListener('click', () => go(i + 1));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') go(i + 1);
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(i - 1);
    if (e.key === 'Escape') closeIfEmbedded();
  });

  // When opened inside the portfolio's modal iframe, "back to portfolio"
  // links should close the popup instead of navigating the iframe away.
  function closeIfEmbedded() {
    if (window.parent !== window) {
      window.parent.postMessage({ type: 'closeCaseStudy' }, '*');
      return true;
    }
    return false;
  }
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a.js-portfolio-link');
    if (!link) return;
    if (closeIfEmbedded()) e.preventDefault();
  });

  go(0);
})();
