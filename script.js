tsParticles.load("tsparticles", {
  background: {
    color: { value: "#ffffff" }
  },
  fpsLimit: 60,
  particles: {
    color: { value: "#ed7e48" },
    links: {
      color: "#093f79",
      distance: 128,
      enable: true,
      opacity: 0.8,
      width: 1
    },
    move: {
      enable: true,
      speed: 1,
      outModes: { default: "bounce" }
    },
    number: {
      value: 180,
      density: { enable: true, area: 800 }
    },
    opacity: { value: 1 },
    shape: { type: "circle" },
    size: { value: { min: 1, max: 5 } }
  },
  interactivity: {
    events: {
      onHover: { enable: true, mode: "repulse" }
    },
    modes: {
      repulse: { distance: 100, duration: 0.4 }
    }
  },
  detectRetina: true
});
