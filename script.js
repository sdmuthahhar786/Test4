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

  // Intersection Observer for Slip Scroll-Reveal Animations
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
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
  const cards = document.querySelectorAll(".card-frame");

  cards.forEach(card => {
    // Reset scale before measuring
    card.style.transform = "none";

    const slip = card.closest(".slip");
    if (!slip) return;

    const slipStyle = getComputedStyle(slip);

    const availableWidth =
      slip.clientWidth -
      parseFloat(slipStyle.paddingLeft) -
      parseFloat(slipStyle.paddingRight);

    const availableHeight =
      slip.clientHeight -
      parseFloat(slipStyle.paddingTop) -
      parseFloat(slipStyle.paddingBottom);

    // Measure the actual content and card
    const cardStyle = getComputedStyle(card);
    const inner = card.querySelector(".card-inner");

    const verticalExtras =
      parseFloat(cardStyle.paddingTop) +
      parseFloat(cardStyle.paddingBottom) +
      parseFloat(cardStyle.borderTopWidth) +
      parseFloat(cardStyle.borderBottomWidth);

    const contentHeight = inner
      ? inner.scrollHeight + verticalExtras
      : card.scrollHeight;

    const naturalHeight = Math.max(
      card.offsetHeight,
      card.scrollHeight,
      contentHeight
    );

    const naturalWidth = card.offsetWidth;

    const scale = Math.min(
      availableWidth / naturalWidth,
      availableHeight / naturalHeight,
      1
    );

    card.style.transform = `scale(${scale})`;
  });
}

window.addEventListener("load", fitInvitationCards);
window.addEventListener("resize", fitInvitationCards);

if (document.fonts) {
  document.fonts.ready.then(fitInvitationCards);
}

document.querySelectorAll(".card-frame img").forEach(img => {
  if (!img.complete) {
    img.addEventListener("load", fitInvitationCards);
  }
});
