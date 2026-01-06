const show = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const keyframes = {
        opacity: [0, 1],
        transform: ['translateY(40px)', 'translateY(0)']
      };

      entry.target.animate(keyframes, {
        duration: 600,
        easing: 'ease-out',
        fill: 'forwards'
      });

      observer.unobserve(entry.target);
    }
  });
};

const observer = new IntersectionObserver(show, {
  threshold: 0.2
});

document.querySelectorAll('.fade-in').forEach(el => {
  observer.observe(el);
});
