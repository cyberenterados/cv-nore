/**
 * DRA. NORELKIS MARIBEL JAIMES FARFÁN
 * Perfil Profesional Sanitario - Medicina Crítica y Urgencias
 * Interactive Core & Biomedical Canvas Telemetry Engine
 */

(function () {
  "use strict";

  // ==========================================================================
  // 1. BIOMEDICAL CANVAS ENGINE (Dynamic Particles & ECG Telemetry Pulse)
  // ==========================================================================
  const canvas = document.getElementById("medicalCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let animationFrameId = null;
    let isCanvasVisible = true;
    let width = 0;
    let height = 0;
    let dpr = 1;

    // Mouse interactive tracker
    const mouse = {
      x: null,
      y: null,
      radius: 140,
      active: false
    };

    // Color palette for biomedical particles
    const particleColors = [
      "rgba(0, 102, 153, ",   // WHO Blue
      "rgba(2, 132, 199, ",   // Clinical Sky/Cyan
      "rgba(13, 148, 136, ",  // Medical Teal
      "rgba(197, 160, 89, "   // Discrete Gold
    ];

    // Particle nodes array
    let particles = [];
    const targetParticleCount = () => {
      const w = window.innerWidth;
      if (w < 600) return 26; // Smooth 60fps on mobile
      if (w < 1024) return 42;
      return 62;
    };

    class Particle {
      constructor() {
        this.reset(true);
      }

      reset(initial = false) {
        const currentW = width > 0 ? width : (window.innerWidth || 360);
        const currentH = height > 0 ? height : 600;
        this.x = initial ? Math.random() * currentW : (Math.random() > 0.5 ? 0 : currentW);
        this.y = Math.random() * currentH;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.radius = Math.random() * 1.6 + 1.2;
        this.colorBase = particleColors[Math.floor(Math.random() * particleColors.length)];
        this.alpha = Math.random() * 0.45 + 0.25;
        this.pulseSpeed = Math.random() * 0.02 + 0.01;
        this.pulsePhase = Math.random() * Math.PI * 2;
      }

      update() {
        this.pulsePhase += this.pulseSpeed;
        const currentAlpha = this.alpha + Math.sin(this.pulsePhase) * 0.15;

        // Natural Brownian drift
        this.x += this.vx;
        this.y += this.vy;

        // Soft screen bounds bounce
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse hover interaction
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius && dist > 0) {
            const force = (1 - dist / mouse.radius) * 0.04;
            this.x -= (dx / dist) * force * 15;
            this.y -= (dy / dist) * force * 15;
          }
        }

        return currentAlpha;
      }

      draw(currentAlpha) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${this.colorBase}${Math.max(0.1, currentAlpha)})`;
        ctx.fill();
      }
    }

    // ==========================================================================
    // ECG (Electrocardiogram) Cardiac Pulse Simulation
    // ==========================================================================
    class ECGTelemetryPulse {
      constructor() {
        this.headX = 0;
        this.speed = 2.4;
        this.trailLength = 260;
        this.nextHeartbeatX = 140;
        this.frameCounter = 0;
        this.history = [];
        this.currentBaselineY = 400;
        this.updateBaseline();
      }

      updateBaseline() {
        // En versión PC (pantalla > 1024px), mantiene exactamente el comportamiento original sin modificar
        if (window.innerWidth > 1024) {
          this.currentBaselineY = (height > 0) ? (height * 0.78) : 520;
          return this.currentBaselineY;
        }

        // En versión móvil / responsive: pasa directamente por debajo del marco de la foto de Norelkis
        const photoFrame = document.querySelector(".hero-photo-frame") || document.querySelector(".hero-photo-container");
        if (photoFrame && canvas) {
          const photoRect = photoFrame.getBoundingClientRect();
          const canvasRect = canvas.getBoundingClientRect();
          const yUnderPhoto = (photoRect.bottom - canvasRect.top) + 24;
          if (yUnderPhoto > 50 && (height === 0 || yUnderPhoto < height - 30)) {
            this.currentBaselineY = yUnderPhoto;
            return this.currentBaselineY;
          }
        }
        this.currentBaselineY = Math.max(140, Math.min((height || 700) * 0.42, 380));
        return this.currentBaselineY;
      }

      baselineY() {
        this.frameCounter++;
        if (this.frameCounter % 30 === 0) {
          this.updateBaseline();
        }
        return this.currentBaselineY;
      }

      getHeartbeatOffset(progress) {
        // progress: 0 to 1 across the P-Q-R-S-T wave complex (~90px width)
        if (progress < 0.15) {
          // P wave (Atrial Depolarization)
          return -Math.sin((progress / 0.15) * Math.PI) * 9;
        } else if (progress < 0.25) {
          // PR segment baseline
          return 0;
        } else if (progress < 0.32) {
          // Q dip
          return Math.sin(((progress - 0.25) / 0.07) * Math.PI) * 7;
        } else if (progress < 0.44) {
          // R spike (Ventricular Depolarization - tall peak)
          const rProg = (progress - 0.32) / 0.12;
          return -Math.sin(rProg * Math.PI) * 44;
        } else if (progress < 0.54) {
          // S wave (negative deflection)
          const sProg = (progress - 0.44) / 0.1;
          return Math.sin(sProg * Math.PI) * 14;
        } else if (progress < 0.68) {
          // ST segment
          return 0;
        } else if (progress < 0.88) {
          // T wave (Ventricular Repolarization)
          const tProg = (progress - 0.68) / 0.2;
          return -Math.sin(tProg * Math.PI) * 15;
        }
        return 0;
      }

      update() {
        const currentWidth = width > 0 ? width : (window.innerWidth || 360);
        this.headX += this.speed;

        if (this.headX > currentWidth + this.trailLength) {
          this.headX = 0;
          this.history = [];
          this.nextHeartbeatX = currentWidth > 800 ? (120 + Math.random() * 80) : (40 + Math.random() * 40);
        }

        const baseY = this.baselineY();
        let yOffset = (Math.random() - 0.5) * 1.5; // subtle sensor noise

        // Check if currently within a heartbeat complex
        const beatWidth = 100;
        if (this.headX >= this.nextHeartbeatX && this.headX <= this.nextHeartbeatX + beatWidth) {
          const progress = (this.headX - this.nextHeartbeatX) / beatWidth;
          yOffset += this.getHeartbeatOffset(progress);
        } else if (this.headX > this.nextHeartbeatX + beatWidth) {
          // Schedule next heartbeat
          this.nextHeartbeatX = this.headX + (currentWidth > 800 ? 340 : 180);
        }

        this.history.push({ x: this.headX, y: baseY + yOffset });

        // Maintain trail buffer
        if (this.history.length > 130) {
          this.history.shift();
        }
      }

      draw() {
        if (this.history.length < 2) return;

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(this.history[0].x, this.history[0].y);

        for (let i = 1; i < this.history.length; i++) {
          ctx.lineTo(this.history[i].x, this.history[i].y);
        }

        // ECG subtle glow and visible pulse
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "rgba(2, 132, 199, 0.65)";
        ctx.stroke();

        // Glowing pulse head
        const head = this.history[this.history.length - 1];
        if (head) {
          ctx.beginPath();
          ctx.arc(head.x, head.y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = "#0284c7";
          ctx.shadowColor = "#0284c7";
          ctx.shadowBlur = 10;
          ctx.fill();
        }
        ctx.restore();
      }
    }

    let ecgPulse = new ECGTelemetryPulse();

    // Canvas size adjustment with Retina/High-DPI scaling
    function resizeCanvas() {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width || canvas.clientWidth || (canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth);
      height = rect.height || canvas.clientHeight || (canvas.parentElement ? canvas.parentElement.clientHeight : 700);

      if (width <= 0) width = window.innerWidth || 360;
      if (height <= 0) height = 650;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Re-initialize particles
      const count = targetParticleCount();
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push(new Particle());
      }

      if (ecgPulse) {
        ecgPulse.updateBaseline();
      }
    }

    // Connect close particles with neural-like telemetry lines
    function drawConnections() {
      const maxDist = width > 768 ? 120 : 85;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.16;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 102, 153, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }

        // Draw connections to mouse cursor if near
        if (mouse.active && mouse.x !== null && mouse.y !== null) {
          const dx = particles[i].x - mouse.x;
          const dy = particles[i].y - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < mouse.radius) {
            const alpha = (1 - dist / mouse.radius) * 0.28;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(2, 132, 199, ${alpha})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
    }

    // Main animation loop
    function animate() {
      if (isCanvasVisible && width > 0 && height > 0) {
        ctx.clearRect(0, 0, width, height);

        // Update & draw particles
        for (let i = 0; i < particles.length; i++) {
          const currentAlpha = particles[i].update();
          particles[i].draw(currentAlpha);
        }

        drawConnections();

        // Update & draw vital ECG wave pulse
        ecgPulse.update();
        ecgPulse.draw();
      }

      // Self-sustaining animation loop that never dies
      animationFrameId = requestAnimationFrame(animate);
    }

    // Optimization: Track visibility without cancelling requestAnimationFrame
    const heroSection = document.getElementById("inicio") || canvas.parentElement;
    if ("IntersectionObserver" in window && heroSection) {
      const canvasObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            isCanvasVisible = entry.isIntersecting;
          });
        },
        { threshold: 0 }
      );
      canvasObserver.observe(heroSection);
    }

    // Mouse event handlers for interactive telemetry
    if (heroSection) {
      heroSection.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      });

      heroSection.addEventListener("mouseleave", () => {
        mouse.active = false;
        mouse.x = null;
        mouse.y = null;
      });
    }

    // Initial setup and immediate animation start
    resizeCanvas();
    animationFrameId = requestAnimationFrame(animate);

    window.addEventListener("resize", () => {
      clearTimeout(window._cvResizeTimer);
      window._cvResizeTimer = setTimeout(resizeCanvas, 100);
    });
  }

  // ==========================================================================
  // 2. SCROLL PROGRESS BAR
  // ==========================================================================
  const scrollProgress = document.getElementById("scroll-progress");
  window.addEventListener("scroll", () => {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = (scrollTop / (docHeight || 1)) * 100;
    scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
  }, { passive: true });

  // ==========================================================================
  // 3. RESPONSIVE MOBILE NAVIGATION
  // ==========================================================================
  const menuBtn = document.querySelector(".menu");
  const nav = document.querySelector("#nav");

  if (menuBtn && nav) {
    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close on link click
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Close when clicking outside
    document.addEventListener("click", (e) => {
      if (!nav.contains(e.target) && !menuBtn.contains(e.target) && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  // ==========================================================================
  // 4. SCROLLSPY (Highlight Active Navigation Anchor)
  // ==========================================================================
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll("#nav a");

  const spyObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            if (link.getAttribute("href") === `#${currentId}`) {
              link.classList.add("active");
            } else {
              link.classList.remove("active");
            }
          });
        }
      });
    },
    { threshold: 0.25 }
  );

  sections.forEach((sec) => spyObserver.observe(sec));

  // ==========================================================================
  // 5. INTERACTIVE COUNTRY TABS (Experiencia Profesional)
  // ==========================================================================
  const tabs = document.querySelectorAll(".tab-btn");
  const countries = document.querySelectorAll(".country-content");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      countries.forEach((c) => c.classList.remove("active-country"));

      tab.classList.add("active");
      const targetId = tab.dataset.country;
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.classList.add("active-country");
      }
    });
  });

  // ==========================================================================
  // 6. COPY TO CLIPBOARD FEEDBACK (WhatsApp, Email & Phone)
  // ==========================================================================
  const toast = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 3000);
  }

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const textToCopy = btn.getAttribute("data-copy");
      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`✓ Copiado: ${textToCopy}`);
        }).catch(() => {
          showToast(`✓ ${textToCopy}`);
        });
      }
    });
  });

  // ==========================================================================
  // 7. FLOATING CONTACT BAR AUTO-HIDE NEAR FOOTER / CONTACT SECTION
  // ==========================================================================
  const floatingBar = document.querySelector(".floating-contact-bar");
  if (floatingBar) {
    const contactSection = document.querySelector("#contacto");
    if (contactSection) {
      const contactHideObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              floatingBar.style.opacity = "0";
              floatingBar.style.pointerEvents = "none";
              floatingBar.style.transform = "translateY(20px)";
            } else {
              floatingBar.style.opacity = "1";
              floatingBar.style.pointerEvents = "auto";
              floatingBar.style.transform = "translateY(0)";
            }
          });
        },
        { threshold: 0.1 }
      );
      contactHideObserver.observe(contactSection);
    }
  }

  // ==========================================================================
  // 8. SCROLL REVEAL OBSERVER
  // ==========================================================================
  const revealElements = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  // ==========================================================================
  // 9. FOOTER COPYRIGHT YEAR
  // ==========================================================================
  const yearEl = document.querySelector("#year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ==========================================================================
  // 10. BROWSER WEB WORKERS SUBSYSTEM (Dedicated Telemetry & Service Worker)
  // ==========================================================================
  let telemetryWorker = null;

  try {
    // Only instantiate dedicated worker if supported and not running under restricted file:/// origin
    if (typeof window !== "undefined" && window.Worker && location.protocol !== "file:") {
      telemetryWorker = new Worker("telemetry-worker.js");

      telemetryWorker.onmessage = function (event) {
        if (event.data && event.data.type === "VITALS_UPDATE") {
          window._telemetryVitals = event.data.vitals;
        }
      };

      // Periodic vital metrics generation request to worker every 4 seconds
      setInterval(() => {
        if (telemetryWorker) {
          telemetryWorker.postMessage({ type: "GENERATE_VITALS" });
        }
      }, 4000);
    }
  } catch (err) {
    console.info("Web Worker running in fallback mode:", err);
  }

  // Register Service Worker for caching and high PageSpeed
  if (typeof navigator !== "undefined" && "serviceWorker" in navigator && location.protocol !== "file:") {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").then(
        (reg) => {
          console.info("ServiceWorker registered successfully with scope:", reg.scope);
        },
        (err) => {
          console.info("ServiceWorker registration skipped:", err);
        }
      );
    });
  }

})();
