document.addEventListener("DOMContentLoaded", () => {
  const curtainOverlay = document.getElementById("curtain-overlay");
  const invitationContainer = document.getElementById("invitation-container");
  const replayBtn = document.getElementById("replay-curtain-btn");
  const slips = document.querySelectorAll(".slip");

  // Open Curtain Handler
  function openInvitation() {
    if (curtainOverlay.classList.contains("opened")) return;
    curtainOverlay.classList.add("opened");
    invitationContainer.classList.add("visible");
    invitationContainer.setAttribute("aria-hidden", "false");
    // Ensure first slip animates in immediately
    if (slips.length > 0) {
      slips[0].classList.add("in-view");
    }
  }

  curtainOverlay.addEventListener("click", openInvitation);
  curtainOverlay.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvitation();
    }
  });

  // Replay Cover Button
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      invitationContainer.scrollTo({ top: 0, behavior: "smooth" });
      setTimeout(() => {
        curtainOverlay.classList.remove("opened");
        invitationContainer.classList.remove("visible");
        invitationContainer.setAttribute("aria-hidden", "true");
      }, 450);
    });
  }

const typingSlips = document.querySelectorAll(
  '.slip[data-slip="2"], .slip[data-slip="3"]'
);

typingSlips.forEach((slip) => {
  const lines = [...slip.querySelectorAll('.typewriter-line')];

  // Preserve original content for each line.
  const originalText = lines.map(line => line.textContent);

  let runId = 0;

  const sleep = ms =>
    new Promise(resolve => setTimeout(resolve, ms));

  async function startTyping() {
    const currentRun = ++runId;

    lines.forEach(line => {
      line.textContent = '';
      line.classList.remove('typing', 'typed');
    });

    // Wait until the bride and groom entrance finishes.
    await sleep(3500);

    if (currentRun !== runId || !slip.classList.contains('in-view')) {
      return;
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const text = originalText[i];

      line.classList.add('typing');

      for (const character of text) {
        if (currentRun !== runId || !slip.classList.contains('in-view')) {
          return;
        }

        line.textContent += character;
        await sleep(55);
      }

      line.classList.remove('typing');
      line.classList.add('typed');

      await sleep(300);
    }
  }

  const observer = new MutationObserver(() => {
    if (slip.classList.contains('in-view')) {
      startTyping();
    } else {
      runId++;
    }
  });

  observer.observe(slip, {
    attributes: true,
    attributeFilter: ['class']
  });

  if (slip.classList.contains('in-view')) {
    startTyping();
  }
});

  // Intersection Observer for Slip Scroll-Reveal Animations
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Play animation when entering the page
        entry.target.classList.add("in-view");
      } else {
        // Reset animation when leaving the page
        entry.target.classList.remove("in-view");
      }
    });
  },
  {
    root: invitationContainer,
    threshold: 0.45,
  }
);

slips.forEach((slip) => observer.observe(slip));

  // Subtle Rose-Gold Shimmer Particles
  const canvas = document.getElementById("shimmer-canvas");
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resizeCanvas);
  resizeCanvas();

  for (let i = 0; i < 250; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.2 + 0.8,
      dx: (Math.random() - 0.5) * 0.25,
      dy: Math.random() * 0.35 + 0.12,
      alpha: Math.random() * 0.45 + 0.15,
    });
  }

  function animateShimmer() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(183, 110, 121, ${p.alpha})`;
      ctx.fill();

      p.x += p.dx;
      p.y += p.dy;

      if (p.y > canvas.height) {
        p.y = -5;
        p.x = Math.random() * canvas.width;
      }
      if (p.x > canvas.width) p.x = 0;
      if (p.x < 0) p.x = canvas.width;
    });
    requestAnimationFrame(animateShimmer);
  }
  animateShimmer();
});

function fitInvitationCards() {
  const cards = Array.from(
    document.querySelectorAll(".card-frame")
  );

  if (!cards.length) return;

  const BASE_WIDTH = 440;
  const BASE_HEIGHT = 820;
  const EXTRA_MARGIN = 8;

  // Reset previous measurements
  cards.forEach(card => {
    card.style.transform = "none";
    card.style.width = BASE_WIDTH + "px";
    card.style.height = BASE_HEIGHT + "px";
  });

  let commonScale = 1;
  let maxContentHeight = BASE_HEIGHT;

  // Find the tallest content
  cards.forEach(card => {
    const inner = card.querySelector(".card-inner");
    if (!inner) return;

    const style = getComputedStyle(card);

    const extras =
      parseFloat(style.paddingTop) +
      parseFloat(style.paddingBottom) +
      parseFloat(style.borderTopWidth) +
      parseFloat(style.borderBottomWidth);

    maxContentHeight = Math.max(
      maxContentHeight,
      inner.scrollHeight + extras
    );
  });

  // Give all cards the same natural height
  cards.forEach(card => {
    card.style.height = maxContentHeight + "px";
  });

  // Calculate one common fit-to-screen scale
  cards.forEach(card => {
    const slip = card.closest(".slip");
    if (!slip) return;

    const style = getComputedStyle(slip);

    const availableWidth =
      slip.clientWidth -
      parseFloat(style.paddingLeft) -
      parseFloat(style.paddingRight) -
      EXTRA_MARGIN * 2;

    const availableHeight =
      slip.clientHeight -
      parseFloat(style.paddingTop) -
      parseFloat(style.paddingBottom) -
      EXTRA_MARGIN * 2;

    commonScale = Math.min(
      commonScale,
      availableWidth / BASE_WIDTH,
      availableHeight / maxContentHeight
    );
  });

  commonScale = Math.max(
    0.1,
    Math.min(commonScale, 1)
  );

  // Apply identical scaling to all cards
  cards.forEach(card => {
    card.style.transform = `scale(${commonScale})`;
  });
}

// Automatically fit invitation cards on mobile
window.addEventListener("load", fitInvitationCards);
window.addEventListener("resize", fitInvitationCards);

// Recalculate after custom fonts finish loading
if (document.fonts) {
  document.fonts.ready.then(fitInvitationCards);
}

// Recalculate after invitation images load
document.querySelectorAll(".card-frame img").forEach(img => {
  if (!img.complete) {
    img.addEventListener("load", fitInvitationCards);
  }
});