/* =========================================================
   SCROLL PROGRESS BAR
   ========================================================= */
window.addEventListener("scroll", () => {
  const bar = document.querySelector(".scroll-progress");
  const scroll =
    (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  bar.style.width = scroll + "%";
});

/* =========================================================
   SMOOTH SCROLL NAVBAR & MOUSE INDICATOR
   ========================================================= */
function smoothScrollTo(targetY, duration = 800, callback) {
  const startY = window.scrollY;
  const diff = targetY - startY;
  let start;

  function step(timestamp) {
    if (!start) start = timestamp;
    const time = timestamp - start;
    const progress = Math.min(time / duration, 1);
    const ease = 0.5 * (1 - Math.cos(Math.PI * progress));
    window.scrollTo(0, startY + diff * ease);
    if (time < duration) {
      requestAnimationFrame(step);
    } else if (callback) {
      callback(); // Panggil setelah scroll selesai
    }
  }
  requestAnimationFrame(step);
}

function scrollToSection(id) {
  const target = document.getElementById(id);
  const offset = document.querySelector(".navbar").offsetHeight;
  if (target) {
    let targetY = target.offsetTop - offset;

    // Kalau target contact, geser sedikit ke bawah untuk trigger efek
    if (id === "contact") {
      targetY += 100; // bisa disesuaikan
    }

    smoothScrollTo(targetY, 800, () => {
      if (id === "contact") {
        document
          .querySelector(".contact-section")
          .classList.add("scrolled-end");
      } else {
        document
          .querySelector(".contact-section")
          .classList.remove("scrolled-end");
      }
    });
  }
}

// Smooth scroll untuk semua link internal (bukan hanya navbar)
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const sectionId = this.getAttribute("href").substring(1);
    scrollToSection(sectionId);
  });
});

/* =========================================================
   RENDER PROJECT LIST
   ========================================================= */
const container = document.querySelector(".project-grid");

projects.forEach((project) => {
  const card = document.createElement("div");
  card.className = "project-card";
  card.setAttribute("data-tilt", "");

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <h3>${project.title}</h3>
    <p class="project-desc">${project.description}</p>
    <div class="tech-tags">
      ${project.tech.map((tag) => `<span>${tag}</span>`).join("")}
    </div>
<div class="project-links">
  ${
    project.github
      ? `<a href="${project.github}" target="_blank">GitHub</a>`
      : project.design
      ? `<a href="${project.design}" target="_blank">View Design</a>`
      : `<span class="coming-soon">Coming Soon</span>`
  }
</div>

  `;

  container.appendChild(card);
});

/* =========================================================
   SCROLLREVEAL ANIMATIONS
   ========================================================= */
ScrollReveal().reveal(
  ".section-title, .about-text, .about-image, .project-card",
  {
    origin: "bottom",
    distance: "40px",
    duration: 1000,
    delay: 100,
    easing: "ease-in-out",
    interval: 150, // Antar-card muncul bergiliran
    reset: false,
  }
);

ScrollReveal().reveal(".skill-card", {
  origin: "bottom",
  distance: "40px",
  duration: 800,
  interval: 100,
});

/* =========================================================
   VANILLA TILT EFFECT
   ========================================================= */
VanillaTilt.init(document.querySelectorAll(".project-card"), {
  max: 15,
  speed: 400,
  glare: true,
  "max-glare": 0.2,
});

/* =========================================================
   STAR PARTICLES ANIMATION WITH SCROLL TAIL & SPEED CHANGE
   ========================================================= */
const canvas = document.getElementById("star-canvas");
if (canvas) {
  const ctx = canvas.getContext("2d");
  let stars = [];
  let isScrolling = false;
  let scrollTimeout;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = document.getElementById("hero").offsetHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  function createStars() {
    stars = [];
    for (let i = 0; i < 80; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speedIdle: Math.random() * 0.4 + 0.1, // kecepatan pelan
        speedScroll: Math.random() * 1.5 + 0.8, // kecepatan cepat
      });
    }
  }

  function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach((star) => {
      if (isScrolling) {
        // Efek garis saat scroll
        ctx.beginPath();
        ctx.moveTo(star.x, star.y);
        ctx.lineTo(star.x, star.y - 10);
        ctx.strokeStyle = "rgba(255,255,255,0.8)";
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        // Titik biasa
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
      }
    });
  }

  function updateStars() {
    stars.forEach((star) => {
      star.y += isScrolling ? star.speedScroll : star.speedIdle;
      if (star.y > canvas.height) {
        star.y = 0;
        star.x = Math.random() * canvas.width;
      }
    });
  }

  function animateStars() {
    drawStars();
    updateStars();
    requestAnimationFrame(animateStars);
  }

  // Deteksi scroll
  window.addEventListener("scroll", () => {
    isScrolling = true;
    clearTimeout(scrollTimeout);
    scrollTimeout = setTimeout(() => {
      isScrolling = false;
    }, 150);
  });

  createStars();
  animateStars();
}

/* =========================================================
   RANDOM STAR EFFECT FOR ABOUT SECTION (SLOW & FEW STARS)
   ========================================================= */
const aboutCanvas = document.getElementById("about-stars");
if (aboutCanvas) {
  const ctx = aboutCanvas.getContext("2d");
  let stars = [];

  function resizeAboutCanvas() {
    aboutCanvas.width = aboutCanvas.offsetWidth;
    aboutCanvas.height = aboutCanvas.offsetHeight;
  }
  window.addEventListener("resize", resizeAboutCanvas);
  resizeAboutCanvas();

  function createRandomStar() {
    return {
      x: Math.random() * aboutCanvas.width,
      y: Math.random() * aboutCanvas.height,
      size: Math.random() * 2 + 1,
      opacity: 0,
      fadeIn: true,
      life: Math.random() * 300 + 200, // durasi hidup 6-10 detik
    };
  }

  function drawStars() {
    ctx.clearRect(0, 0, aboutCanvas.width, aboutCanvas.height);
    stars.forEach((star) => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
      ctx.fill();
    });
  }

  function updateStars() {
    stars.forEach((star, index) => {
      if (star.fadeIn) {
        star.opacity += 0.003; // lebih lambat muncul
        if (star.opacity >= 1) star.fadeIn = false;
      } else {
        star.opacity -= 0.003; // lebih lambat hilang
      }
      star.life--;
      if (star.life <= 0 || star.opacity <= 0) {
        stars[index] = createRandomStar();
      }
    });
  }

  function animateStars() {
    if (stars.length < 15) {
      // jumlah bintang lebih sedikit
      stars.push(createRandomStar());
    }
    drawStars();
    updateStars();
    requestAnimationFrame(animateStars);
  }

  animateStars();
}

/* =========================================================
   TYPEWRITER EFFECT FOR HERO SECTION
   ========================================================= */
function typeWriterEffect(element, text, delay = 150, callback) {
  let i = 0;
  const cursor = document.createElement("span");
  cursor.className = "type-cursor";
  cursor.textContent = "|";
  element.textContent = "";
  element.appendChild(cursor);

  function type() {
    if (i < text.length) {
      // Tampilkan huruf
      cursor.insertAdjacentText("beforebegin", text.charAt(i));
      i++;

      // Blink sekali tiap huruf
      cursor.style.visibility = "visible";
      setTimeout(() => {
        cursor.style.visibility = "hidden";
        setTimeout(() => {
          cursor.style.visibility = "visible";
          setTimeout(type, delay); // lanjut huruf berikutnya
        }, delay / 2);
      }, delay / 2);
    } else {
      cursor.remove(); // hapus cursor setelah selesai mengetik
      if (callback) {
        setTimeout(callback, 300);
      }
    }
  }

  type();
}

document.addEventListener("DOMContentLoaded", () => {
  const titleEl = document.querySelector(".big-title");
  const subtitleEl = document.querySelector(".subtitle");

  const titleText = titleEl.textContent;
  const subtitleText = subtitleEl.textContent;

  // Kosongkan teks awal
  titleEl.textContent = "";
  subtitleEl.textContent = "";

  typeWriterEffect(titleEl, titleText, 50, () => {
    typeWriterEffect(subtitleEl, subtitleText, 30);
  });
});

/* =========================================================
   PROJECTS SECTION STAR BACKGROUND + PARALLAX SCROLL
   ========================================================= */
const projCanvas = document.getElementById("project-stars");
if (projCanvas) {
  const ctx = projCanvas.getContext("2d");
  let stars = [];

  function resizeProjCanvas() {
    projCanvas.width = projCanvas.offsetWidth;
    projCanvas.height = projCanvas.offsetHeight;
  }
  window.addEventListener("resize", resizeProjCanvas);
  resizeProjCanvas();

  function createStar() {
    return {
      x: Math.random() * projCanvas.width,
      y: Math.random() * projCanvas.height,
      size: Math.random() * 2,
      opacity: Math.random() * 0.5 + 0.5,
    };
  }

  for (let i = 0; i < 100; i++) {
    stars.push(createStar());
  }

  function drawStars() {
    ctx.clearRect(0, 0, projCanvas.width, projCanvas.height);
    stars.forEach((star) => {
      ctx.beginPath();
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${star.opacity})`;
      ctx.fill();
    });
  }

  function animateStars() {
    drawStars();
    requestAnimationFrame(animateStars);
  }

  animateStars();
}

/* =========================================================
   PARALLAX EFFECT MOUNTAINS LAYER (FULL IMAGE UNTIL NEXT SECTION)
   ========================================================= */
window.addEventListener("scroll", () => {
  const projSection = document.querySelector(".projects-parallax");
  const nextSection = projSection.nextElementSibling; // section setelah projects
  const layerBack = document.querySelector(".layer-mountain-back");
  const layerMid = document.querySelector(".layer-middle");

  if (!projSection || !nextSection || !layerBack || !layerMid) return;

  const nextTop = nextSection.offsetTop;
  const scrollY = window.scrollY;
  const windowH = window.innerHeight;

  // Jarak sebelum fade mulai (misal 300px sebelum next section)
  const fadeStart = nextTop - windowH;
  const fadeEnd = nextTop;

  if (scrollY < fadeStart) {
    // Gunung tetap full
    layerBack.style.transform = `translateY(0px)`;
    layerMid.style.transform = `translateY(0px)`;
    layerBack.style.opacity = 1;
    layerMid.style.opacity = 1;
  } else if (scrollY >= fadeStart && scrollY < fadeEnd) {
    // Turun + fade out
    const progress = (scrollY - fadeStart) / (fadeEnd - fadeStart);
    layerBack.style.transform = `translateY(${progress * 380}px)`;
    layerMid.style.transform = `translateY(${progress * 200}px)`;
    layerBack.style.opacity = 1 - progress;
    layerMid.style.opacity = 1 - progress;
  } else {
    // Hilang total
    layerBack.style.opacity = 0;
    layerMid.style.opacity = 0;
  }
});

/* =========================================================
   Scroll effect for contact section
   ========================================================= */
window.addEventListener("scroll", function () {
  const contactSection = document.querySelector(".contact-section");
  const scrollPos = window.scrollY + window.innerHeight;
  const docHeight = document.documentElement.scrollHeight;

  if (scrollPos >= docHeight - 50) {
    contactSection.classList.add("scrolled-end");
  } else {
    contactSection.classList.remove("scrolled-end");
  }
});

/* =========================================================
   LAMP PARALLAX EFFECT ON HOVER
   ========================================================= */
const lampWrapper = document.querySelector(".lamp-wrapper");
const lampColor = document.querySelector(".lamp.color");

if (lampWrapper && lampColor) {
  lampWrapper.addEventListener("mousemove", (e) => {
    const rect = lampWrapper.getBoundingClientRect();
    const x = e.clientX - rect.left; // posisi X di dalam lamp
    const y = e.clientY - rect.top; // posisi Y di dalam lamp
    const moveX = (x / rect.width - 0.5) * 20; // max 20px
    const moveY = (y / rect.height - 0.5) * 20; // max 20px
    lampColor.style.transform = `scale(1.06) translate(${moveX}px, ${moveY}px)`;
  });

  lampWrapper.addEventListener("mouseleave", () => {
    lampColor.style.transform = "scale(1)";
  });
}

// Klik lampu untuk kembali ke home (hero section)
lampWrapper.addEventListener("click", () => {
  scrollToSection("hero");
});

/* =========================================================
   CUSTOM CURSOR FOR LAMP HOVER
   ========================================================= */
const lampCursor = document.querySelector(".lamp-cursor");

if (lampWrapper && lampCursor) {
  lampWrapper.addEventListener("mouseenter", () => {
    document.body.style.cursor = "none"; // hide default cursor
    lampCursor.style.opacity = "1";
  });

  lampWrapper.addEventListener("mousemove", (e) => {
    lampCursor.style.left = e.clientX + "px";
    lampCursor.style.top = e.clientY + "px";
  });

  lampWrapper.addEventListener("mouseleave", () => {
    document.body.style.cursor = ""; // restore default cursor
    lampCursor.style.opacity = "0";
  });
}

/* =========================================================
   SKILLS SECTION PER-WORD SCRAMBLE LOOP ON HOVER
   ========================================================= */
(function () {
  const SCRAMBLE_CHARS =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

  function ensureOriginal(el) {
    if (!el.dataset.original) {
      el.dataset.original = el.textContent;
    }
    return el.dataset.original;
  }

  function startScramble(el) {
    const original = ensureOriginal(el);
    clearInterval(el._scrambleInterval);

    el._scrambleInterval = setInterval(() => {
      el.textContent = original
        .split("")
        .map((ch) => {
          if (ch === " ") return " ";
          return SCRAMBLE_CHARS[
            Math.floor(Math.random() * SCRAMBLE_CHARS.length)
          ];
        })
        .join("");
    }, 50);
  }

  function stopScramble(el) {
    clearInterval(el._scrambleInterval);
    el._scrambleInterval = null;
    el.textContent = ensureOriginal(el);
  }

  document
    .querySelectorAll(".skills-intro span, .skills-contact-text span")
    .forEach((wordEl) => {
      ensureOriginal(wordEl);

      wordEl.addEventListener("mouseenter", () => startScramble(wordEl));
      wordEl.addEventListener("mouseleave", () => stopScramble(wordEl));
    });
})();

/* =========================================================
   SKILLS SECTION INTERACTION (Glow + Drag + Scroll Close)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const skillsSection = document.querySelector(".skills-section");
  const showSkillsBtn = document.querySelector(".btn-show-skills");
  const skillsCanvas = document.getElementById("skills-canvas");
  const ctx = skillsCanvas.getContext("2d");

  let circles = [];
  let animationId;
  let isOpen = false;

  let mouse = { x: 0, y: 0 };
  let draggingCircle = null;

  const leftPanel = document.querySelector(".skills-panel-left");
  const rightPanel = document.querySelector(".skills-panel-right");

  // Data skill dengan level
  const skillData = [
    { name: "Figma", level: 90 },
    { name: "HTML", level: 95 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 80 },
    { name: "React", level: 60 },
    { name: "Python", level: 85 },
    { name: "Git", level: 80 },
    { name: "Canva", level: 95 },
    { name: "Responsive", level: 80 },
    { name: "Wireframing", level: 90 },
    { name: "Kotlin", level: 80 },
    { name: "Jetpack Compose", level: 70 },
    { name: "MYSQL ", level: 70 },
  ];

  // Resize canvas
  function resizeCanvas() {
    skillsCanvas.width = skillsSection.clientWidth;
    skillsCanvas.height = skillsSection.clientHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  // Init circles
  function initCircles() {
    const colors = ["#4fc3f7", "#f7a14f", "#4ff79f", "#f74fd1", "#f74f4f"];
    circles = [];

    // Urutkan data skill dari level terendah ke tertinggi
    const sortedSkills = [...skillData].sort((a, b) => a.level - b.level);

    const screenWidth = window.innerWidth;
    let minRadius, maxRadius, gapPercent;

    if (screenWidth <= 480) {
      minRadius = 15;
      maxRadius = 45;
      gapPercent = 0.4;
    } else if (screenWidth <= 768) {
      minRadius = 20;
      maxRadius = 60;
      gapPercent = 0.35;
    } else {
      minRadius = 30;
      maxRadius = 100;
      gapPercent = 0.3;
    }

    const canvasGapWidth = skillsCanvas.width * gapPercent;
    const gapXStart = (skillsCanvas.width - canvasGapWidth) / 2;

    sortedSkills.forEach((skill) => {
      // Radius mengikuti level skill
      const r = minRadius + (skill.level / 100) * (maxRadius - minRadius);

      const x = gapXStart + Math.random() * (canvasGapWidth - r * 2);
      const y = Math.random() * skillsCanvas.height;

      circles.push({
        name: skill.name,
        level: skill.level,
        x: x,
        y: y,
        r: r,
        color: colors[Math.floor(Math.random() * colors.length)],
        dx: (Math.random() - 0.5) * 1.5,
        dy: (Math.random() - 0.5) * 1.5,
      });
    });
  }

  // Helper: draw wrapped text ke dalam lingkaran
function drawWrappedText(ctx, text, x, y, maxWidth, fontSize) {
  ctx.font = `bold ${fontSize}px Montserrat`;
  ctx.fillStyle = "#0d1b2a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const words = text.split(" ");
  let line = "";
  const lines = [];

  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && n > 0) {
      lines.push(line.trim());
      line = words[n] + " ";
    } else {
      line = testLine;
    }
  }
  lines.push(line.trim());

  const lineHeight = fontSize + 2;
  const totalHeight = lines.length * lineHeight;
  const startY = y - totalHeight / 2 + lineHeight / 2;

  lines.forEach((l, i) => {
    ctx.fillText(l, x, startY + i * lineHeight);
  });
}

  // Animate
function animateCircles() {
  // Bersihkan canvas
  ctx.clearRect(0, 0, skillsCanvas.width, skillsCanvas.height);

  // Background krem (sesuai style terakhir kamu)
  ctx.fillStyle = "#e0d7c6"; // bisa diganti sesuai selera (#0d1b2a kalau mau gelap)
  ctx.fillRect(0, 0, skillsCanvas.width, skillsCanvas.height);

  circles.forEach((c) => {
    // Update posisi kalau sedang di-drag
    if (draggingCircle === c) {
      c.x = mouse.x;
      c.y = mouse.y;
    } else {
      c.x += c.dx;
      c.y += c.dy;

      // Pantulan tepi
      if (c.x + c.r > skillsCanvas.width || c.x - c.r < 0) c.dx *= -1;
      if (c.y + c.r > skillsCanvas.height || c.y - c.r < 0) c.dy *= -1;
    }

    // Hover glow (desktop only)
    const dist = Math.hypot(mouse.x - c.x, mouse.y - c.y);
    if (dist < c.r) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.3)";
      ctx.shadowBlur = 20;
    } else {
      ctx.shadowBlur = 0;
    }

    // Gambar lingkaran
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2, false);
    ctx.fillStyle = c.color;
    ctx.fill();
    ctx.closePath();

    ctx.shadowBlur = 0; // reset shadow biar teks gak ikut glow

    // Gambar teks dalam bubble (multi-line)
    const fontSize = Math.min(16, Math.max(10, c.r / 2));
    drawWrappedText(ctx, c.name, c.x, c.y, c.r * 1.5, fontSize);
  });

  animationId = requestAnimationFrame(animateCircles);
}

  // Mouse events
  skillsCanvas.addEventListener("mousemove", (e) => {
    const rect = skillsCanvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
  });

  skillsCanvas.addEventListener("mousedown", () => {
    draggingCircle = circles.find(
      (c) => Math.hypot(mouse.x - c.x, mouse.y - c.y) < c.r
    );
  });

  skillsCanvas.addEventListener("mouseup", () => {
    draggingCircle = null;
  });

  // Touch events + Swipe gesture (untuk HP/Tablet)
  let touchStartY = null;

  skillsCanvas.addEventListener("touchstart", (e) => {
    const rect = skillsCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;

    draggingCircle = circles.find(
      (c) => Math.hypot(mouse.x - c.x, mouse.y - c.y) < c.r
    );

    touchStartY = touch.clientY; // simpan posisi awal swipe
  });

  skillsCanvas.addEventListener("touchmove", (e) => {
    const rect = skillsCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;

    // swipe gesture deteksi
    if (!draggingCircle && touchStartY !== null) {
      const diffY = touch.clientY - touchStartY;
      if (diffY > 80) {
        // geser ke bawah lebih dari 80px
        closeSkills(); // tutup panel
        unlockScroll(); // buka scroll body
        touchStartY = null;
      }
    }

    e.preventDefault(); // cegah scroll halaman saat drag/swipe
  });

  skillsCanvas.addEventListener("touchend", () => {
    draggingCircle = null;
    touchStartY = null;
  });

  // Touch events (untuk HP/Tablet)
  skillsCanvas.addEventListener("touchstart", (e) => {
    const rect = skillsCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;

    draggingCircle = circles.find(
      (c) => Math.hypot(mouse.x - c.x, mouse.y - c.y) < c.r
    );
  });

  skillsCanvas.addEventListener("touchmove", (e) => {
    const rect = skillsCanvas.getBoundingClientRect();
    const touch = e.touches[0];
    mouse.x = touch.clientX - rect.left;
    mouse.y = touch.clientY - rect.top;
    e.preventDefault(); // cegah scroll layar saat drag
  });

  skillsCanvas.addEventListener("touchend", () => {
    draggingCircle = null;
  });

  // Open skills
  function openSkills() {
    skillsSection.classList.add("full-screen-mode");
    skillsSection.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
      skillsSection.classList.add("open");
      initCircles();
      animateCircles();

      isOpen = true;
      progress = 0; // RESET progress agar animasi konsisten
      lockScroll();
      window.addEventListener("wheel", handleWheelScroll, { passive: false });
    }, 400);
  }

  // Close skills
  function closeSkills() {
    skillsSection.classList.remove("open");
    cancelAnimationFrame(animationId);
    isOpen = false;

    // Hapus inline transform supaya CSS bisa animasi lagi
    if (leftPanel && rightPanel) {
      leftPanel.style.transform = "";
      rightPanel.style.transform = "";
    }

    setTimeout(() => {
      skillsSection.classList.remove("full-screen-mode");
    }, 600);
  }

  // Button click
  if (showSkillsBtn) {
    showSkillsBtn.addEventListener("click", openSkills);
  }

  // Scroll-based close (progress animation)
  let progress = 0; // progress penutupan 0-1

  function lockScroll() {
    document.body.style.overflow = "hidden"; // kunci scroll
  }

  function unlockScroll() {
    document.body.style.overflow = ""; // buka scroll
  }

  function handleWheelScroll(e) {
    if (!isOpen) return;

    // Tentukan arah scroll
    if (e.deltaY > 0) {
      // Scroll down → progress tambah
      progress += 0.05;
    } else {
      // Scroll up → progress kurang
      progress -= 0.05;
    }

    // Batasi progress antara 0 dan 1
    progress = Math.max(0, Math.min(1, progress));

    // Update posisi panel
    const maxOpen = 85; // persen terbuka
    const translateX = maxOpen - maxOpen * progress;
    if (leftPanel && rightPanel) {
      leftPanel.style.transform = `translateX(-${translateX}%)`;
      rightPanel.style.transform = `translateX(${translateX}%)`;
    }

    // Fade bubble sesuai progress
    ctx.globalAlpha = 1 - progress;

    // Kalau progress sudah 1 → tutup & lepas scroll
    if (progress >= 1) {
      ctx.globalAlpha = 1;
      closeSkills();
      unlockScroll();
      window.removeEventListener("wheel", handleWheelScroll);
    }

    // Prevent default scroll supaya tidak geser halaman
    e.preventDefault();
  }
});

window.addEventListener("resize", () => {
  // Sesuaikan ukuran canvas dengan layar
  skillsCanvas.width = window.innerWidth;
  skillsCanvas.height = window.innerHeight;

  // Reset & inisialisasi ulang lingkaran sesuai ukuran baru
  initCircles();
});

/* =========================================================
   Form input email Formspree
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const formData = {
        name: contactForm.name.value,
        email: contactForm.email.value,
        message: contactForm.message.value,
      };

      try {
        const res = await fetch("/api/sendForm", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });

        if (res.ok) {
          alert("Pesan berhasil dikirim!");
          contactForm.reset();
        } else {
          alert("Gagal mengirim pesan.");
        }
      } catch (err) {
        alert("Terjadi kesalahan, coba lagi.");
      }
    });
  }
});

/* =========================================================
   // About Me photo effect for touch devices
   ========================================================= */
const aboutPhoto = document.querySelector(".about-photo img");

if (aboutPhoto) {
  // Saat user tap & hold → berwarna
  aboutPhoto.addEventListener("touchstart", () => {
    aboutPhoto.style.filter = "grayscale(0%)";
  });

  // Saat user lepas → kembali grayscale
  aboutPhoto.addEventListener("touchend", () => {
    aboutPhoto.style.filter = "grayscale(100%)";
  });

  // Kalau user geser jari keluar → tetap reset
  aboutPhoto.addEventListener("touchcancel", () => {
    aboutPhoto.style.filter = "grayscale(100%)";
  });
}

/* =========================================================
   // Contact lamp interaction for touch devices
   ========================================================= */
const lamps = document.querySelectorAll(".lamp-wrapper");

lamps.forEach((wrapper) => {
  const lampOff = wrapper.querySelector(".lamp.bw");
  const lampOn = wrapper.querySelector(".lamp.color");

  if (lampOff && lampOn) {
    // Saat user tap → lampu nyala
    wrapper.addEventListener("touchstart", () => {
      lampOff.style.opacity = "0";
      lampOn.style.opacity = "1";
      lampOn.style.transform = "scale(1.06)";
    });

    // Saat user lepas → lampu mati lagi
    wrapper.addEventListener("touchend", () => {
      lampOff.style.opacity = "1";
      lampOn.style.opacity = "0";
      lampOn.style.transform = "scale(1)";
    });

    // Kalau touch batal (misalnya geser jari keluar) → reset
    wrapper.addEventListener("touchcancel", () => {
      lampOff.style.opacity = "1";
      lampOn.style.opacity = "0";
      lampOn.style.transform = "scale(1)";
    });
  }
});

