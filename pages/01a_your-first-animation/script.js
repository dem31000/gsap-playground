gsap.to(".card", {
  opacity: 1,
  scale: 1,
  duration: 2,
  onComplete: () => {
    gsap.to(".card", {
      repeat: -1,
      y: -20,
      yoyo: true,
      duration: 0.5,
    });
  },
});
