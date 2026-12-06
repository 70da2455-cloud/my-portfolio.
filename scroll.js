document.addEventListener("DOMContentLoaded", () => {
  // 1. Intersection Observer for Skills & Projects animations
  const animatedBoxes = document.querySelectorAll(".skill_box, .project_box");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedBoxes.forEach((box) => {
    observer.observe(box);
  });

  // 2. High-Performance Instant Smooth Scroll Function (Zero Lag on Mobile)
  function fastSmoothScrollTo(targetY = 0, duration = 320) {
    const startY = window.pageYOffset || document.documentElement.scrollTop;
    const distance = targetY - startY;
    if (Math.abs(distance) < 5) return;

    let startTime = null;
    const easeOutQuart = (t) => 1 - --t * t * t * t;

    function step(currentTime) {
      if (!startTime) startTime = currentTime;
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      window.scrollTo(0, startY + distance * easeOutQuart(progress));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        window.scrollTo(0, targetY);
      }
    }

    requestAnimationFrame(step);
  }

  // 3. Floating Scroll-To-Top Button & Home Link
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  const checkScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollY > 250) {
      scrollTopBtn?.classList.add("show");
    } else {
      scrollTopBtn?.classList.remove("show");
    }
  };

  window.addEventListener("scroll", checkScroll, { passive: true });
  checkScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      fastSmoothScrollTo(0, 320);
    });
  }

  // 4. Smooth Anchor Clicks without Delay
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      if (this.id === "whatsappBtn") return; // Handled separately below

      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId === "#top") {
        e.preventDefault();
        fastSmoothScrollTo(0, 320);
        return;
      }

      const targetElem = document.querySelector(targetId);
      if (targetElem) {
        e.preventDefault();
        const offset = targetElem.offsetTop - 20;
        fastSmoothScrollTo(offset, 350);
      }
    });
  });

  // 5. Top WhatsApp Unavailable Shake & Alert in English
  const whatsappBtn = document.getElementById("whatsappBtn");
  const whatsappTooltip = document.getElementById("whatsappTooltip");
  let whatsappTimeout = null;

  if (whatsappBtn) {
    whatsappBtn.addEventListener("click", (e) => {
      e.preventDefault();

      // Trigger shake animation
      whatsappBtn.classList.remove("shake-red");
      void whatsappBtn.offsetWidth; // Force DOM reflow
      whatsappBtn.classList.add("shake-red");

      // Show English tooltip ("Unavailable")
      if (whatsappTooltip) {
        whatsappTooltip.classList.add("show");
      }

      if (whatsappTimeout) {
        clearTimeout(whatsappTimeout);
      }

      whatsappTimeout = setTimeout(() => {
        whatsappBtn.classList.remove("shake-red");
        if (whatsappTooltip) {
          whatsappTooltip.classList.remove("show");
        }
      }, 1600);
    });
  }
});