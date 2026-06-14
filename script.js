(() => {
  "use strict";

  const CONFIG = {
    personName: "Nobita",
    celebrationISO: "2026-06-13T00:00:00+05:00",
    wish: "May your day be filled with happiness, love, and unforgettable memories.",
    confettiColors: ["#ffe3a1", "#f4bdc9", "#b9e6d5", "#9cc7e4", "#fffaf7"],
  };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  let toastTimer = 0;

  document.addEventListener("DOMContentLoaded", () => {
    hydratePersonalDetails();
    setupCountdown();
    setupSceneObjects();
    setupHeroThreeScene();
    setupAmbientCanvas();
    setupCursorTrail();
    setupAudioControls();
    setupTypingWish();
    setupFireworks();
    setupLightbox();
    setupGiftBoxes();
    setupParallax();
    setupRevealObserver();
    setupCakeScene();
    runIntroAnimations();
  });

  function hydratePersonalDetails() {
    document.title = `Happy Birthday ${CONFIG.personName}`;
    $$("[data-person-name]").forEach((element) => {
      element.textContent = CONFIG.personName;
    });
  }

  function setupCountdown() {
    const countdown = $("#countdown");
    if (!countdown) return;

    const units = {
      days: $('[data-unit="days"]', countdown),
      hours: $('[data-unit="hours"]', countdown),
      minutes: $('[data-unit="minutes"]', countdown),
      seconds: $('[data-unit="seconds"]', countdown),
    };

    const target = getNextCelebrationDate();
    const update = () => {
      const remaining = Math.max(0, target.getTime() - Date.now());
      const days = Math.floor(remaining / 86400000);
      const hours = Math.floor((remaining % 86400000) / 3600000);
      const minutes = Math.floor((remaining % 3600000) / 60000);
      const seconds = Math.floor((remaining % 60000) / 1000);

      units.days.textContent = String(days).padStart(2, "0");
      units.hours.textContent = String(hours).padStart(2, "0");
      units.minutes.textContent = String(minutes).padStart(2, "0");
      units.seconds.textContent = String(seconds).padStart(2, "0");
    };

    update();
    window.setInterval(update, 1000);
  }

  function getNextCelebrationDate() {
    const target = new Date(CONFIG.celebrationISO);
    if (Number.isNaN(target.getTime())) return new Date(Date.now() + 86400000);

    const now = new Date();
    while (target.getTime() <= now.getTime()) {
      target.setFullYear(target.getFullYear() + 1);
    }
    return target;
  }

  function setupSceneObjects() {
    const scene = $("#sceneObjects");
    if (!scene || prefersReducedMotion) return;

    const balloonColors = ["#f4bdc9", "#b9e6d5", "#9cc7e4", "#ffe3a1", "#fff6dc"];
    const fragment = document.createDocumentFragment();

    for (let index = 0; index < 10; index += 1) {
      const balloon = document.createElement("span");
      balloon.className = "balloon";
      balloon.style.left = `${random(4, 94)}%`;
      balloon.style.setProperty("--size", `${random(3.8, 6.2)}rem`);
      balloon.style.setProperty("--duration", `${random(17, 29)}s`);
      balloon.style.setProperty("--delay", `${random(-18, 2)}s`);
      balloon.style.setProperty("--drift", `${random(-80, 80)}px`);
      balloon.style.setProperty("--balloon-color", balloonColors[index % balloonColors.length]);
      fragment.appendChild(balloon);
    }

    for (let index = 0; index < 64; index += 1) {
      const star = document.createElement("span");
      star.className = "twinkle-star";
      star.style.left = `${random(0, 100)}%`;
      star.style.top = `${random(0, 86)}%`;
      star.style.setProperty("--size", `${random(2, 5)}px`);
      star.style.setProperty("--duration", `${random(1.5, 4.8)}s`);
      star.style.setProperty("--delay", `${random(-4, 0)}s`);
      fragment.appendChild(star);
    }

    for (let index = 0; index < 20; index += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.style.left = `${random(2, 98)}%`;
      sparkle.style.top = `${random(8, 92)}%`;
      sparkle.style.setProperty("--size", `${random(0.35, 0.7)}rem`);
      sparkle.style.setProperty("--duration", `${random(4, 8)}s`);
      sparkle.style.setProperty("--delay", `${random(-7, 0)}s`);
      sparkle.style.setProperty("--drift", `${random(-45, 45)}px`);
      sparkle.style.setProperty("--sparkle-color", CONFIG.confettiColors[index % CONFIG.confettiColors.length]);
      fragment.appendChild(sparkle);
    }

    const emojis = ["🎂", "🎉", "🎁", "❤️"];
    for (let index = 0; index < 14; index += 1) {
      const emoji = document.createElement("span");
      emoji.className = "floating-emoji";
      emoji.textContent = emojis[index % emojis.length];
      emoji.style.setProperty("--x", `${random(3, 94)}%`);
      emoji.style.setProperty("--y", `${random(12, 86)}%`);
      emoji.style.setProperty("--size", `${random(1.1, 1.9)}rem`);
      emoji.style.setProperty("--duration", `${random(4.8, 9.5)}s`);
      emoji.style.setProperty("--delay", `${random(-8, 0)}s`);
      emoji.style.setProperty("--drift", `${random(-38, 38)}px`);
      fragment.appendChild(emoji);
    }

    for (let index = 0; index < 12; index += 1) {
      const heart = document.createElement("span");
      heart.className = "ambient-heart";
      heart.textContent = "♥";
      heart.style.setProperty("--x", `${random(4, 96)}%`);
      heart.style.setProperty("--y", `${random(15, 90)}%`);
      heart.style.setProperty("--size", `${random(1, 1.8)}rem`);
      heart.style.setProperty("--duration", `${random(5, 11)}s`);
      heart.style.setProperty("--delay", `${random(-10, 0)}s`);
      heart.style.setProperty("--drift", `${random(-50, 50)}px`);
      heart.style.setProperty("--heart-color", index % 2 ? "#f4bdc9" : "#ffe3a1");
      fragment.appendChild(heart);
    }

    scene.appendChild(fragment);
  }

  function setupHeroThreeScene() {
    const canvas = $("#heroThreeCanvas");
    if (!canvas || prefersReducedMotion || !window.THREE) return;

    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(54, 1, 0.1, 160);
      camera.position.z = 38;

      const particleCount = 520;
      const positions = [];
      const colors = [];
      const palette = [
        new THREE.Color("#ffe3a1"),
        new THREE.Color("#f4bdc9"),
        new THREE.Color("#b9e6d5"),
        new THREE.Color("#9cc7e4"),
      ];

      for (let index = 0; index < particleCount; index += 1) {
        positions.push(random(-52, 52), random(-34, 34), random(-38, 20));
        const color = palette[index % palette.length];
        colors.push(color.r, color.g, color.b);
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
      geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));

      const material = new THREE.PointsMaterial({
        size: 2.2,
        sizeAttenuation: false,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });

      const points = new THREE.Points(geometry, material);
      scene.add(points);

      const resize = () => {
        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || window.innerHeight;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const animate = () => {
        points.rotation.y += 0.0008;
        points.rotation.x = Math.sin(performance.now() * 0.00012) * 0.05;
        renderer.render(scene, camera);
        window.requestAnimationFrame(animate);
      };

      resize();
      animate();
      window.addEventListener("resize", resize, { passive: true });
    } catch (error) {
      console.warn("Hero Three.js scene failed to initialize.", error);
    }
  }

  function setupAmbientCanvas() {
    const canvas = $("#ambientCanvas");
    if (!canvas || prefersReducedMotion) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    const particles = [];
    const palette = ["rgba(255, 227, 161, 0.65)", "rgba(244, 189, 201, 0.55)", "rgba(185, 230, 213, 0.45)"];

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(canvas.clientWidth * ratio);
      canvas.height = Math.floor(canvas.clientHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles.length = 0;

      for (let index = 0; index < 72; index += 1) {
        particles.push({
          x: random(0, canvas.clientWidth),
          y: random(0, canvas.clientHeight),
          radius: random(0.7, 2.3),
          speed: random(0.08, 0.32),
          drift: random(-0.16, 0.16),
          color: palette[index % palette.length],
        });
      }
    };

    const draw = () => {
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
      particles.forEach((particle) => {
        particle.y -= particle.speed;
        particle.x += particle.drift;

        if (particle.y < -8) {
          particle.y = canvas.clientHeight + 8;
          particle.x = random(0, canvas.clientWidth);
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = particle.color;
        context.shadowColor = particle.color;
        context.shadowBlur = 14;
        context.fill();
      });
      window.requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize, { passive: true });
  }

  function setupCursorTrail() {
    if (prefersReducedMotion || window.matchMedia("(pointer: coarse)").matches) return;

    let lastTrail = 0;
    window.addEventListener(
      "pointermove",
      (event) => {
        const now = performance.now();
        if (now - lastTrail < 34) return;
        lastTrail = now;

        const dot = document.createElement("span");
        dot.className = "trail-dot";
        dot.style.left = `${event.clientX}px`;
        dot.style.top = `${event.clientY}px`;
        document.body.appendChild(dot);

        if (window.gsap) {
          gsap.to(dot, {
            opacity: 0,
            scale: 0,
            duration: 0.72,
            ease: "power2.out",
            onComplete: () => dot.remove(),
          });
        } else {
          dot.animate(
            [
              { opacity: 0.9, transform: "scale(1)" },
              { opacity: 0, transform: "scale(0)" },
            ],
            { duration: 720, easing: "ease-out" },
          ).onfinish = () => dot.remove();
        }
      },
      { passive: true },
    );
  }

  function setupAudioControls() {
    const musicToggle = $("#musicToggle");
    const volumeSlider = $("#volumeSlider");
    const birthdaySong = $("#birthdaySong");
    const audio = new CelebrationAudio(Number(volumeSlider?.value || 0.36));

    volumeSlider?.addEventListener("input", () => {
      audio.setVolume(Number(volumeSlider.value));
    });

    musicToggle?.addEventListener("click", async () => {
      try {
        if (audio.ambiencePlaying) {
          audio.stopAmbience();
          musicToggle.setAttribute("aria-pressed", "false");
          announce("Soft music paused.");
          return;
        }

        await audio.startAmbience();
        musicToggle.setAttribute("aria-pressed", "true");
        announce("Soft music playing.");
      } catch (error) {
        console.warn("Unable to play ambience.", error);
        announce("Your browser blocked audio. Tap once more to allow music.");
      }
    });

    birthdaySong?.addEventListener("click", async () => {
      try {
        if (audio.songPlaying) {
          audio.stopSong();
          birthdaySong.setAttribute("aria-pressed", "false");
          birthdaySong.textContent = "Birthday Song";
          announce("Birthday song stopped.");
          return;
        }

        await audio.playBirthdaySong(() => {
          birthdaySong.setAttribute("aria-pressed", "false");
          birthdaySong.textContent = "Birthday Song";
        });
        birthdaySong.setAttribute("aria-pressed", "true");
        birthdaySong.textContent = "Pause Song";
        announce("Birthday song playing.");
      } catch (error) {
        console.warn("Unable to play birthday melody.", error);
        announce("Your browser blocked the song. Tap once more to allow music.");
      }
    });
  }

  class CelebrationAudio {
    constructor(volume) {
      this.volume = volume;
      this.context = null;
      this.master = null;
      this.ambienceNodes = [];
      this.songNodes = [];
      this.songTimer = 0;
      this.ambiencePlaying = false;
      this.songPlaying = false;
    }

    async ensureContext() {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!AudioContext) throw new Error("Web Audio API is not supported.");

      if (!this.context) {
        this.context = new AudioContext();
        this.master = this.context.createGain();
        this.master.gain.value = this.volume;
        this.master.connect(this.context.destination);
      }

      if (this.context.state === "suspended") {
        await this.context.resume();
      }
    }

    setVolume(value) {
      this.volume = value;
      if (this.master && this.context) {
        this.master.gain.setTargetAtTime(value, this.context.currentTime, 0.05);
      }
    }

    async startAmbience() {
      await this.ensureContext();
      if (this.ambiencePlaying) return;

      const now = this.context.currentTime;
      const frequencies = [261.63, 329.63, 392.0, 523.25];
      this.ambienceNodes = frequencies.map((frequency, index) => {
        const oscillator = this.context.createOscillator();
        const gain = this.context.createGain();
        oscillator.type = index === 3 ? "triangle" : "sine";
        oscillator.frequency.value = frequency;
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(index === 3 ? 0.012 : 0.026, now + 1.2);
        oscillator.connect(gain).connect(this.master);
        oscillator.start(now);
        return { oscillator, gain };
      });

      this.ambiencePlaying = true;
    }

    stopAmbience() {
      if (!this.context || !this.ambiencePlaying) return;

      const now = this.context.currentTime;
      this.ambienceNodes.forEach(({ oscillator, gain }) => {
        gain.gain.cancelScheduledValues(now);
        gain.gain.setTargetAtTime(0, now, 0.15);
        oscillator.stop(now + 0.7);
      });
      this.ambienceNodes = [];
      this.ambiencePlaying = false;
    }

    async playBirthdaySong(onFinish) {
      await this.ensureContext();
      if (this.songPlaying) return;

      this.songPlaying = true;
      const notes = [
        ["C4", 0.32], ["C4", 0.32], ["D4", 0.62], ["C4", 0.62], ["F4", 0.62], ["E4", 1.05],
        ["C4", 0.32], ["C4", 0.32], ["D4", 0.62], ["C4", 0.62], ["G4", 0.62], ["F4", 1.05],
        ["C4", 0.32], ["C4", 0.32], ["C5", 0.62], ["A4", 0.62], ["F4", 0.62], ["E4", 0.62], ["D4", 1.05],
        ["Bb4", 0.32], ["Bb4", 0.32], ["A4", 0.62], ["F4", 0.62], ["G4", 0.62], ["F4", 1.18],
      ];

      let time = this.context.currentTime + 0.08;
      notes.forEach(([note, duration]) => {
        this.scheduleTone(noteToFrequency(note), time, duration);
        time += duration;
      });

      window.clearTimeout(this.songTimer);
      this.songTimer = window.setTimeout(() => {
        this.songPlaying = false;
        this.songNodes = [];
        onFinish?.();
      }, Math.max(0, (time - this.context.currentTime) * 1000));
    }

    scheduleTone(frequency, start, duration) {
      const oscillator = this.context.createOscillator();
      const gain = this.context.createGain();
      const filter = this.context.createBiquadFilter();

      oscillator.type = "triangle";
      oscillator.frequency.setValueAtTime(frequency, start);
      filter.type = "lowpass";
      filter.frequency.value = 1600;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.12, start + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.001, start + Math.max(duration - 0.04, 0.08));

      oscillator.connect(filter).connect(gain).connect(this.master);
      oscillator.start(start);
      oscillator.stop(start + duration);
      this.songNodes.push({ oscillator, gain });
    }

    stopSong() {
      if (!this.context || !this.songPlaying) return;
      window.clearTimeout(this.songTimer);
      this.songNodes.forEach(({ oscillator }) => {
        try {
          oscillator.stop();
        } catch (error) {
          if (error.name !== "InvalidStateError") console.warn(error);
        }
      });
      this.songNodes = [];
      this.songPlaying = false;
    }
  }

  function noteToFrequency(note) {
    const notes = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
    const match = note.match(/^([A-G](?:#|b)?)(\d)$/);
    if (!match) return 440;
    const [, pitch, octaveText] = match;
    const semitone = notes[pitch] + (Number(octaveText) - 4) * 12 - 9;
    return 440 * 2 ** (semitone / 12);
  }

  function setupTypingWish() {
    const typedWish = $("#typedWish");
    const messageCard = $("#messageCard");
    if (!typedWish || !messageCard) return;

    let started = false;
    const startTyping = () => {
      if (started) return;
      started = true;

      if (prefersReducedMotion) {
        typedWish.textContent = CONFIG.wish;
        typedWish.classList.add("is-complete");
        return;
      }

      let index = 0;
      const timer = window.setInterval(() => {
        typedWish.textContent = CONFIG.wish.slice(0, index);
        index += 1;
        if (index > CONFIG.wish.length) {
          window.clearInterval(timer);
          typedWish.classList.add("is-complete");
        }
      }, 46);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startTyping();
          observer.disconnect();
        }
      },
      { threshold: 0.45 },
    );

    observer.observe(messageCard);
  }

  function setupFireworks() {
    const card = $("#messageCard");
    if (!card) return;

    const trigger = (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX || rect.left + rect.width / 2;
      const y = event.clientY || rect.top + rect.height / 2;
      launchFireworks(x, y, 4);
      announce("The birthday sky lit up.");
    };

    card.addEventListener("click", trigger);
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        trigger(event);
      }
    });
  }

  let fireworkParticles = [];
  let fireworkAnimationFrame = 0;

  function launchFireworks(x, y, bursts = 1) {
    const canvas = $("#fireworksCanvas");
    const context = canvas?.getContext("2d");
    if (!canvas || !context || prefersReducedMotion) {
      createConfettiBurst(x, y, 42);
      return;
    }

    syncCanvasSize(canvas, context);
    for (let burst = 0; burst < bursts; burst += 1) {
      const originX = x + random(-70, 70);
      const originY = y + random(-45, 45);
      for (let index = 0; index < 46; index += 1) {
        const angle = (Math.PI * 2 * index) / 46;
        const speed = random(1.5, 5.4);
        fireworkParticles.push({
          x: originX,
          y: originY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: random(42, 78),
          maxLife: 78,
          color: CONFIG.confettiColors[index % CONFIG.confettiColors.length],
        });
      }
    }

    if (!fireworkAnimationFrame) drawFireworks(canvas, context);
  }

  function drawFireworks(canvas, context) {
    syncCanvasSize(canvas, context);
    context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);

    fireworkParticles = fireworkParticles.filter((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.035;
      particle.life -= 1;

      const opacity = Math.max(0, particle.life / particle.maxLife);
      context.globalAlpha = opacity;
      context.beginPath();
      context.arc(particle.x, particle.y, 2.2, 0, Math.PI * 2);
      context.fillStyle = particle.color;
      context.shadowColor = particle.color;
      context.shadowBlur = 12;
      context.fill();
      return particle.life > 0;
    });

    context.globalAlpha = 1;
    if (fireworkParticles.length) {
      fireworkAnimationFrame = window.requestAnimationFrame(() => drawFireworks(canvas, context));
    } else {
      fireworkAnimationFrame = 0;
      context.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
    }
  }

  function setupLightbox() {
    const lightbox = $("#lightbox");
    const image = $("#lightboxImage");
    const caption = $("#lightboxCaption");
    const closeButton = $("#lightboxClose");
    const prevButton = $("#lightboxPrev");
    const nextButton = $("#lightboxNext");
    const galleryItems = $$(".polaroid");
    if (!lightbox || !image || !caption || !galleryItems.length) return;

    let activeIndex = 0;

    const open = (index) => {
      activeIndex = (index + galleryItems.length) % galleryItems.length;
      const item = galleryItems[activeIndex];
      const itemImage = $("img", item);
      image.src = itemImage.src;
      image.alt = itemImage.alt;
      caption.textContent = $("figcaption", item)?.textContent || "";
      lightbox.hidden = false;
      window.requestAnimationFrame(() => lightbox.classList.add("is-open"));
      closeButton?.focus();
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      window.setTimeout(() => {
        lightbox.hidden = true;
        image.removeAttribute("src");
      }, 220);
    };

    galleryItems.forEach((item, index) => {
      item.tabIndex = 0;
      item.setAttribute("role", "button");
      item.setAttribute("aria-label", `Open ${$("figcaption", item)?.textContent || "memory"}`);
      item.addEventListener("click", () => open(index));
      item.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open(index);
        }
      });
    });

    closeButton?.addEventListener("click", close);
    prevButton?.addEventListener("click", () => open(activeIndex - 1));
    nextButton?.addEventListener("click", () => open(activeIndex + 1));
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });
    window.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") open(activeIndex - 1);
      if (event.key === "ArrowRight") open(activeIndex + 1);
    });
  }

  function setupGiftBoxes() {
    const message = $("#surpriseMessage");
    $$(".gift-box").forEach((gift) => {
      gift.addEventListener("click", () => {
        const isOpening = !gift.classList.contains("is-open");
        $$(".gift-box").forEach((otherGift) => otherGift.classList.remove("is-open"));
        gift.classList.toggle("is-open", isOpening);

        if (message) {
          message.textContent = isOpening ? gift.dataset.message : "Choose a gift to reveal a tiny promise.";
        }

        if (isOpening) {
          const rect = gift.getBoundingClientRect();
          createConfettiBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, 36);
        }
      });
    });
  }

  function setupParallax() {
    const parallaxItems = $$("[data-parallax]");
    if (!parallaxItems.length || prefersReducedMotion) return;

    let ticking = false;
    const update = () => {
      const scrollY = window.scrollY;
      parallaxItems.forEach((item) => {
        const strength = Number(item.dataset.parallax || 0.15);
        item.style.transform = `translate3d(0, ${scrollY * strength}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true },
    );
  }

  function setupRevealObserver() {
    const revealItems = $$(".reveal");
    if (!revealItems.length) return;

    if (prefersReducedMotion) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    revealItems.forEach((item) => observer.observe(item));
  }

  function setupCakeScene() {
    const canvas = $("#cakeCanvas");
    const fallback = $("#cakeFallback");
    if (!canvas) return;

    if (!window.THREE) {
      fallback.hidden = false;
      canvas.hidden = true;
      return;
    }

    try {
      const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.outputEncoding = THREE.sRGBEncoding;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
      camera.position.set(0, 6.2, 15);
      camera.lookAt(0, 1.7, 0);

      const cake = new THREE.Group();
      scene.add(cake);

      const ambient = new THREE.AmbientLight(0xfff2d0, 1.15);
      const key = new THREE.DirectionalLight(0xffe3a1, 1.4);
      key.position.set(4, 7, 5);
      const rim = new THREE.PointLight(0xf4bdc9, 1.8, 24);
      rim.position.set(-5, 5, -4);
      scene.add(ambient, key, rim);

      const materials = {
        cakePink: new THREE.MeshStandardMaterial({ color: "#f0a0b8", roughness: 0.38, metalness: 0.04 }),
        cakeCream: new THREE.MeshStandardMaterial({ color: "#fff2cf", roughness: 0.32, metalness: 0.02 }),
        gold: new THREE.MeshStandardMaterial({ color: "#d8ad55", roughness: 0.28, metalness: 0.34 }),
        mint: new THREE.MeshStandardMaterial({ color: "#b9e6d5", roughness: 0.36, metalness: 0.02 }),
        candle: new THREE.MeshStandardMaterial({ color: "#9cc7e4", roughness: 0.35, metalness: 0.02 }),
        flame: new THREE.MeshBasicMaterial({ color: "#ffe3a1", transparent: true, opacity: 0.95 }),
      };

      addCakeLayer(cake, 3.9, 1.25, 0.2, materials.cakePink, materials.gold);
      addCakeLayer(cake, 2.9, 1.05, 1.38, materials.cakeCream, materials.cakePink);
      addCakeLayer(cake, 2.0, 0.85, 2.35, materials.mint, materials.gold);
      addDecorations(cake, materials);

      const candles = addCandles(cake, materials);
      const smokePuffs = [];

      const resize = () => {
        const width = canvas.clientWidth || window.innerWidth;
        const height = canvas.clientHeight || 480;
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };

      const animate = () => {
        cake.rotation.y += 0.003;
        candles.flames.forEach((flame, index) => {
          if (!flame.visible) return;
          const pulse = 1 + Math.sin(performance.now() * 0.007 + index) * 0.12;
          flame.scale.set(pulse, pulse, pulse);
        });

        for (let index = smokePuffs.length - 1; index >= 0; index -= 1) {
          const puff = smokePuffs[index];
          puff.position.y += 0.018;
          puff.material.opacity -= 0.006;
          puff.scale.multiplyScalar(1.006);
          if (puff.material.opacity <= 0) {
            scene.remove(puff);
            smokePuffs.splice(index, 1);
          }
        }

        renderer.render(scene, camera);
        window.requestAnimationFrame(animate);
      };

      $("#lightCandles")?.addEventListener("click", () => {
        candles.flames.forEach((flame) => {
          flame.visible = true;
        });
        candles.lights.forEach((light) => {
          light.visible = true;
        });
        announce("Candles lit.");
      });

      $("#blowCandles")?.addEventListener("click", () => {
        const wereLit = candles.flames.some((flame) => flame.visible);
        candles.flames.forEach((flame) => {
          flame.visible = false;
        });
        candles.lights.forEach((light) => {
          light.visible = false;
        });
        if (wereLit) {
          createSmoke(scene, smokePuffs);
          announce("Candles blown out. Make a wish.");
        } else {
          announce("Light the candles first, then blow them out.");
        }
      });

      canvas.addEventListener("click", (event) => {
        if (window.gsap) {
          gsap.to(cake.rotation, { y: cake.rotation.y + Math.PI * 2, duration: 1.2, ease: "power3.out" });
        } else {
          cake.rotation.y += Math.PI / 3;
        }
        createConfettiBurst(event.clientX, event.clientY, 54);
        announce("The cake twirled for you.");
      });

      resize();
      animate();
      window.addEventListener("resize", resize, { passive: true });
    } catch (error) {
      console.warn("Cake Three.js scene failed to initialize.", error);
      fallback.hidden = false;
      canvas.hidden = true;
    }
  }

  function addCakeLayer(group, radius, height, y, material, rimMaterial) {
    const layer = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 96), material);
    layer.position.y = y;
    layer.castShadow = true;
    group.add(layer);

    const rim = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.98, 0.08, 12, 96), rimMaterial);
    rim.position.y = y + height / 2 + 0.02;
    rim.rotation.x = Math.PI / 2;
    group.add(rim);
  }

  function addDecorations(group, materials) {
    const gemGeometry = new THREE.SphereGeometry(0.095, 16, 12);
    const positions = [
      { radius: 3.95, y: 0.42, count: 28 },
      { radius: 2.95, y: 1.58, count: 22 },
      { radius: 2.05, y: 2.5, count: 16 },
    ];

    positions.forEach((ring) => {
      for (let index = 0; index < ring.count; index += 1) {
        const angle = (Math.PI * 2 * index) / ring.count;
        const gem = new THREE.Mesh(gemGeometry, index % 2 ? materials.gold : materials.cakeCream);
        gem.position.set(Math.cos(angle) * ring.radius, ring.y, Math.sin(angle) * ring.radius);
        group.add(gem);
      }
    });
  }

  function addCandles(group, materials) {
    const flames = [];
    const lights = [];
    const candleGeometry = new THREE.CylinderGeometry(0.08, 0.08, 0.9, 16);
    const flameGeometry = new THREE.SphereGeometry(0.16, 18, 18);
    const positions = [
      [0, 0],
      [0.72, 0],
      [-0.72, 0],
      [0, 0.72],
      [0, -0.72],
    ];

    positions.forEach(([x, z]) => {
      const candle = new THREE.Mesh(candleGeometry, materials.candle);
      candle.position.set(x, 3.32, z);
      group.add(candle);

      const flame = new THREE.Mesh(flameGeometry, materials.flame.clone());
      flame.position.set(x, 3.9, z);
      flame.scale.set(0.8, 1.4, 0.8);
      flame.visible = false;
      group.add(flame);
      flames.push(flame);

      const light = new THREE.PointLight(0xffd77a, 0.55, 4);
      light.position.set(x, 4, z);
      light.visible = false;
      group.add(light);
      lights.push(light);
    });

    return { flames, lights };
  }

  function createSmoke(scene, smokePuffs) {
    const material = new THREE.MeshBasicMaterial({ color: "#fffaf7", transparent: true, opacity: 0.22, depthWrite: false });
    for (let index = 0; index < 8; index += 1) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(random(0.12, 0.28), 16, 12), material.clone());
      puff.position.set(random(-0.9, 0.9), random(3.75, 4.15), random(-0.9, 0.9));
      scene.add(puff);
      smokePuffs.push(puff);
    }
  }

  function runIntroAnimations() {
    window.setTimeout(() => {
      createConfettiBurst(window.innerWidth / 2, window.innerHeight * 0.28, prefersReducedMotion ? 28 : 96);
    }, 450);

    if (!window.gsap || prefersReducedMotion) return;

    gsap.from(".kicker", { opacity: 0, y: 18, duration: 0.7, ease: "power2.out" });
    gsap.from(".hero-title", { opacity: 0, y: 30, scale: 0.96, duration: 0.95, delay: 0.12, ease: "power3.out" });
    gsap.from(".birthday-name", { opacity: 0, y: 26, duration: 0.85, delay: 0.36, ease: "power3.out" });
    gsap.from(".hero-copy, .hero-actions, .countdown", {
      opacity: 0,
      y: 24,
      duration: 0.72,
      delay: 0.58,
      stagger: 0.1,
      ease: "power2.out",
    });
  }

  function createConfettiBurst(x, y, count = 60) {
    const fragment = document.createDocumentFragment();
    for (let index = 0; index < count; index += 1) {
      const piece = document.createElement("span");
      piece.className = "confetti-piece";
      piece.style.left = `${x}px`;
      piece.style.top = `${y}px`;
      piece.style.setProperty("--confetti-color", CONFIG.confettiColors[index % CONFIG.confettiColors.length]);
      fragment.appendChild(piece);

      const destinationX = random(-260, 260);
      const destinationY = random(120, 420);
      const rotation = `${random(-720, 720)}deg`;

      if (window.gsap && !prefersReducedMotion) {
        gsap.to(piece, {
          x: destinationX,
          y: destinationY,
          rotation,
          opacity: 0,
          duration: random(1.2, 2.4),
          ease: "power3.out",
          onComplete: () => piece.remove(),
        });
      } else {
        piece.style.setProperty("--x", `${destinationX}px`);
        piece.style.setProperty("--y", `${destinationY}px`);
        piece.style.setProperty("--rot", rotation);
        piece.style.animation = `confettiFall ${random(1.2, 2.1)}s ease-out forwards`;
        window.setTimeout(() => piece.remove(), 2200);
      }
    }
    document.body.appendChild(fragment);
  }

  function syncCanvasSize(canvas, context) {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.floor(window.innerWidth * ratio);
    const height = Math.floor(window.innerHeight * ratio);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
  }

  function announce(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function random(min, max) {
    return Math.random() * (max - min) + min;
  }
})();
