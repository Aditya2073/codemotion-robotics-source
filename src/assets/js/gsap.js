import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";


gsap.registerPlugin(ScrollTrigger);

  // Left section animation
  gsap.from(".hero-left", {
    x: -100,
    opacity: 0,
    duration: 1.2,
    ease: "power3.out"
  });

  // Right section animation
  gsap.from(".hero-right", {
    x: 100,
    opacity: 0,
    duration: 1.2,
    delay: 0.2,
    ease: "power3.out"
  });

  // Floating badges animation
  gsap.to(".floating-badge", {
    y: -12,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.3
  });


  // Clients content animation
  gsap.from(".clients-content", {
    scrollTrigger: {
      trigger: ".clients-section",
      start: "top 80%"
    },
    x: -80,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Client logos stagger animation
  gsap.from(".client-logo", {
    scrollTrigger: {
      trigger: ".clients-section",
      start: "top 80%"
    },
    y: 60,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "back.out(1.7)"
  });

  // Optional hover effect
  gsap.utils.toArray(".client-logo").forEach((logo) => {
    logo.addEventListener("mouseenter", () => {
      gsap.to(logo, {
        scale: 1.08,
        duration: 0.3
      });
    });

    logo.addEventListener("mouseleave", () => {
      gsap.to(logo, {
        scale: 1,
        duration: 0.3
      });
    });
  });


  // Features heading animation
  gsap.from(".features-heading", {
    scrollTrigger: {
      trigger: ".features-section",
      start: "top 75%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Feature cards stagger animation
  gsap.from(".feature-card", {
    scrollTrigger: {
      trigger: ".features-section",
      start: "top 70%"
    },
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.15,
    ease: "power4.out"
  });

  // Floating icon animation
  gsap.to(".feature-icon", {
    y: -8,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.2
  });

  // Hover animation for cards
  gsap.utils.toArray(".feature-card .card").forEach((card) => {

    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        y: -10,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });

  });


  // Why-choose-us heading
  gsap.from(".how-heading", {
    scrollTrigger: {
      trigger: ".how-section",
      start: "top 75%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Steps animation
  gsap.from(".how-step", {
    scrollTrigger: {
      trigger: ".how-section",
      start: "top 70%"
    },
    y: 100,
    opacity: 0,
    duration: 1,
    stagger: 0.25,
    ease: "back.out(1.7)"
  });

  // Number pulse animation
  gsap.to(".how-number", {
    scale: 1.08,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    stagger: 0.2
  });

  // Buttons animation
  gsap.from(".how-buttons .btn", {
    scrollTrigger: {
      trigger: ".how-buttons",
      start: "top 90%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
    ease: "power2.out"
  });

  // Hover animation for steps
  gsap.utils.toArray(".how-step").forEach((step) => {

    step.addEventListener("mouseenter", () => {
      gsap.to(step, {
        y: -10,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    step.addEventListener("mouseleave", () => {
      gsap.to(step, {
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });

  });


  // About image reveal
  gsap.from(".about-image", {
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 75%"
    },
    x: -120,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  });

  // About content reveal
  gsap.from(".about-content", {
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 75%"
    },
    x: 120,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  });

  // Checklist stagger animation
  gsap.from(".about-item", {
    scrollTrigger: {
      trigger: ".about-section",
      start: "top 70%"
    },
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
  });

  // Floating image effect
  gsap.to(".about-image", {
    y: -12,
    duration: 3,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // Check icon pulse animation
  gsap.to(".about-check", {
    scale: 1.15,
    duration: 1.2,
    repeat: -1,
    yoyo: true,
    stagger: 0.2,
    ease: "power1.inOut"
  });

  // Hover animation for list items
  gsap.utils.toArray(".about-item").forEach((item) => {

    item.addEventListener("mouseenter", () => {
      gsap.to(item, {
        x: 10,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    item.addEventListener("mouseleave", () => {
      gsap.to(item, {
        x: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });

  });


  // Projects heading animation
  gsap.from(".projects-heading", {
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 75%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Project cards stagger animation
  gsap.from(".project-card", {
    scrollTrigger: {
      trigger: ".projects-section",
      start: "top 70%"
    },
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.12,
    ease: "power4.out"
  });

  // Hover animation for project cards
  gsap.utils.toArray(".project-card .card").forEach((card) => {

    card.addEventListener("mouseenter", () => {
      gsap.to(card, {
        y: -10,
        duration: 0.3,
        ease: "power2.out"
      });
    });

    card.addEventListener("mouseleave", () => {
      gsap.to(card, {
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      });
    });

  });


  // Contact heading animation
  gsap.from(".contact-heading", {
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 75%"
    },
    y: 50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Contact form reveal
  gsap.from(".contact-form", {
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 70%"
    },
    x: -60,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
  });

  // Contact info reveal
  gsap.from(".contact-info", {
    scrollTrigger: {
      trigger: ".contact-section",
      start: "top 70%"
    },
    x: 60,
    opacity: 0,
    duration: 1,
    delay: 0.15,
    ease: "power3.out"
  });
