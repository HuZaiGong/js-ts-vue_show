/* ============================================
   Compare Page JS: Scroll animations
   Performance: disconnect after reveal, avoid layout thrash
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  const cards = document.querySelectorAll('.detail-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    for (let i = 0; i < entries.length; i++) {
      if (entries[i].isIntersecting) {
        const el = entries[i].target;
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
        observer.unobserve(el); // stop observing once revealed
      }
    }
  }, { threshold: 0.1 });

  for (let i = 0; i < cards.length; i++) {
    const card = cards[i];
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    // Use CSS custom property for stagger — avoids inline style string concatenation
    card.style.transition = 'opacity .6s var(--ease), transform .6s var(--ease)';
    card.style.transitionDelay = (i * .12) + 's';
    observer.observe(card);
  }
});
