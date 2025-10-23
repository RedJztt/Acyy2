



document.addEventListener("DOMContentLoaded", () => {
  // ====== Elements ======
  const loadingScreen = document.getElementById("loading-screen");
  const heroVideo = document.getElementById("heroVideo");
  const fadeSections = document.querySelectorAll(".fade-section");
  const form = document.getElementById("contact-form");
  const messengerLink = document.getElementById("messenger-link");
  const discordLink = document.getElementById("discord-link");
  const priceDisplay = document.getElementById("estimated-price");
  const divisions = document.querySelectorAll(".division");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("section");
  const guidelineItems = document.querySelectorAll(".guideline-item");

  // ====== Data ======
  const rankOrder = ["iron","bronze","silver","gold","platinum","diamond","ascendant","immortal"];
  const rankPrices = {
    iron: [35,35,35],
    bronze: [45,45,45],
    silver: [55,55,55],
    gold: [80,90,100],
    platinum: [120,130,140],
    diamond: [200,220,240],
    ascendant: [350,400,500],
    immortal: [700,900,1000]
  };

  let currentRank = "iron", currentSub = 1;
  let desiredRank = "iron", desiredSub = 1;

  // ====== Functions ======

  // Fade-in sections
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("visible"));
  }, { threshold: 0.12 });
  fadeSections.forEach(s => observer.observe(s));

  // Update price display
  function calculatePrice() {
    const getValue = (rank, sub) => rankOrder.indexOf(rank) * 3 + (sub - 1);
    const currentValue = getValue(currentRank, currentSub);
    const desiredValue = getValue(desiredRank, desiredSub);
    if(desiredValue <= currentValue) return priceDisplay.textContent = 0;

    let totalPrice = 0;
    let rankIndex = rankOrder.indexOf(currentRank);
    let sub = currentSub - 1;

    for(let i = currentValue; i < desiredValue; i++){
      totalPrice += rankPrices[rankOrder[rankIndex]][sub];
      sub++;
      if(sub > 2){ sub = 0; rankIndex++; }
    }
    priceDisplay.textContent = totalPrice;
  }

  // Update rank & subdivision images
  function setupDivision(division, idx) {
    const ranks = division.querySelectorAll(".rank");
    const subs = division.querySelectorAll(".subdivision");
    let selRank = division.querySelector(".rank.selected")?.dataset.rank || "iron";
    let selSub = parseInt(division.querySelector(".subdivision.selected")?.dataset.sub) || 1;

    function updateImages() {
      const selectedRankEl = division.querySelector(`.rank[data-rank="${selRank}"]`);
      const img = selectedRankEl.querySelector(".rank-img");
      if(img) img.src = `icons/${selRank}${selSub}.png`;
      if(img) img.alt = `${selRank.toUpperCase()} ${selSub}`;

      ranks.forEach(r => r.classList.remove("selected"));
      subs.forEach(s => s.classList.remove("selected"));

      selectedRankEl.classList.add("selected");
      division.querySelector(`.subdivision[data-sub="${selSub}"]`)?.classList.add("selected");

      if(idx === 0){ currentRank = selRank; currentSub = selSub; }
      if(idx === 1){ desiredRank = selRank; desiredSub = selSub; }

      calculatePrice();
    }

    ranks.forEach(rank => rank.addEventListener("click", () => { selRank = rank.dataset.rank; selSub = 1; updateImages(); }));
    subs.forEach(sub => sub.addEventListener("click", () => { selSub = parseInt(sub.dataset.sub); updateImages(); }));

    updateImages();
  }

  divisions.forEach(setupDivision);

  // Social links
  messengerLink.href = "https://m.me/yourpageusername";
  discordLink.href = "https://discord.gg/your-invite";
  messengerLink.target = discordLink.target = "_blank";

  // Form submission
  form.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const ign = document.getElementById("ign").value.trim();
    const service = document.getElementById("service").value;
    const current = document.getElementById("current-rank").value.trim();
    const goal = document.getElementById("goal-rank").value.trim();
    const notes = document.getElementById("notes").value.trim();

    const message = `Hi, I'm ${name} (IGN: ${ign}). Service: ${service}. Current: ${current}. Goal: ${goal}. Notes: ${notes}`;
    const encoded = encodeURIComponent(message);
    const messengerURL = `https://www.facebook.com/dialog/send?link=https://acyboost.com&app_id=YOUR_APP_ID&redirect_uri=https://acyboost.com&message=${encoded}`;
    window.open(messengerURL, "_blank");
    form.reset();
  });

  // Nav link highlight
  window.addEventListener("scroll", () => {
    let current = '';
    sections.forEach(sec => { if(window.scrollY >= sec.offsetTop - 200) current = sec.getAttribute('id'); });
    navLinks.forEach(a => { a.classList.remove('active'); if(a.getAttribute('href').includes(current)) a.classList.add('active'); });
  });

  // Loading screen
  window.addEventListener('load', () => {
    loadingScreen.style.opacity = 0;
    setTimeout(() => loadingScreen.style.display = 'none', 600);
  });

  // GSAP Animations
  if(typeof gsap !== "undefined"){
    gsap.registerPlugin(ScrollTrigger);
    gsap.from(".boost-card", {
      scrollTrigger: { trigger: ".boost-section", start: "top 80%", end: "bottom 20%", toggleActions: "play none none reverse" },
      y: 50, opacity: 0, stagger: 0.2, duration: 0.8, ease: "power3.out"
    });
  }

  // Guideline fade-in
  const guidelineObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('visible'); });
  }, { threshold: 0.2 });
  guidelineItems.forEach(item => guidelineObserver.observe(item));
});
