 window.addEventListener("load", () => {
      // Image animation
gsap.fromTo(".hero-img",
  {
    y: 20,        // ចាប់ផ្តើមនៅក្រោម
    opacity: 1,
  },
  {
    y: -20,       // ឡើងលើ
    opacity: 1,
    duration: 2,
    ease: "sine.inOut",
    repeat: -1,   // loop ជានិច្ច
    yoyo: true    // ឡើង ↔ ចុះ
  }
);

  });