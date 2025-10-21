document.addEventListener("DOMContentLoaded", () => {
  const loadingScreen = document.getElementById("loading-screen");
  const heroVideo = document.getElementById("heroVideo");
  const fadeSections = document.querySelectorAll(".fade-section");
  const form = document.getElementById("contact-form");
  const messengerLink = document.getElementById("messenger-link");
  const discordLink = document.getElementById("discord-link");
  const priceDisplay = document.getElementById("estimated-price");

  const rankOrder = ["iron","bronze","silver","gold","platinum","diamond","ascendant","immortal"];

  // Prices per subdivision
  const rankPrices = {
    "iron": [35, 35, 35],
    "bronze": [45, 45, 45],
    "silver": [55, 55, 55],
    "gold": [80, 90, 100],
    "platinum": [120, 130, 140],
    "diamond": [200, 220, 240],
    "ascendant": [350, 400, 500],
    "immortal": [700, 900, 1000]
  };

  let currentRank = "iron", currentSub = 1;
  let desiredRank = "iron", desiredSub = 1;

  // Parallax for hero video
  function parallaxScroll() {
    const scrollY = window.pageYOffset;
    if (window.innerWidth >= 768 && heroVideo) {
      heroVideo.style.transform = `translateY(${scrollY * 0.3}px) scale(1.05)`;
    } else if (heroVideo) {
      heroVideo.style.transform = "none";
    }
  }
  window.addEventListener("scroll", parallaxScroll);
  parallaxScroll();

  // Intersection Observer for fade-in
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting) entry.target.classList.add("visible");
    });
  }, { threshold: 0.12 });
  fadeSections.forEach(s => observer.observe(s));

  // Social links
  const fbPage = "https://m.me/yourpageusername"; 
  const discordInvite = "https://discord.gg/your-invite";
  messengerLink.href = fbPage;
  discordLink.href = discordInvite;
  messengerLink.target = "_blank";
  discordLink.target = "_blank";

  // Form submit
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

  // Carousel setup
  function setupCarousel(id) {
    const carousel = document.getElementById(id);
    if(!carousel) return;
    const items = carousel.querySelectorAll(".carousel-item");
    const total = items.length;
    const angle = 360 / total;

    items.forEach((item, i) => {
      item.style.transform = `rotateY(${i * angle}deg) translateZ(300px)`;
    });
  }
  setupCarousel("proof-carousel");
  setupCarousel("review-carousel");

  // Division selection & image update
  const divisions = document.querySelectorAll('.division');

  function calculatePrice() {
    const startIndex = rankOrder.indexOf(currentRank);
    const endIndex = rankOrder.indexOf(desiredRank);

    if(startIndex > endIndex || (startIndex === endIndex && currentSub >= desiredSub)) {
      priceDisplay.innerText = "0";
      return;
    }

    let total = 0;

    for(let i = startIndex; i <= endIndex; i++) {
      let rank = rankOrder[i];

      if(i === startIndex && i === endIndex) {
        total += rankPrices[rank].slice(currentSub - 1, desiredSub).reduce((a,b) => a+b, 0);
      } else if(i === startIndex) {
        total += rankPrices[rank].slice(currentSub - 1).reduce((a,b) => a+b, 0);
      } else if(i === endIndex) {
        total += rankPrices[rank].slice(0, desiredSub).reduce((a,b) => a+b, 0);
      } else {
        total += rankPrices[rank].reduce((a,b) => a+b, 0);
      }
    }

    priceDisplay.innerText = total;
  }

  divisions.forEach(division => {
    const ranks = division.querySelectorAll('.rank');
    const subs = division.querySelectorAll('.subdivision');

    let selRank = division.querySelector('.rank.selected')?.dataset.rank || "iron";
    let selSub = parseInt(division.querySelector('.subdivision.selected')?.dataset.sub || "1");

    function updateImage() {
      const rankDiv = division.querySelector(`.rank[data-rank="${selRank}"]`);
      if(!rankDiv) return;
      const img = rankDiv.querySelector('.rank-img');
      if(img) {
        img.src = `icons/${selRank}${selSub}.png`;
        img.alt = `${selRank.toUpperCase()} ${selSub}`;
      }

      // Update global variables
      if(division === divisions[0]) { currentRank = selRank; currentSub = selSub; }
      if(division === divisions[1]) { desiredRank = selRank; desiredSub = selSub; }
      calculatePrice();
    }

    ranks.forEach(rank => {
      rank.addEventListener('click', () => {
        ranks.forEach(r => r.classList.remove('selected'));
        rank.classList.add('selected');
        selRank = rank.dataset.rank;
        updateImage();
      });
    });

    subs.forEach(sub => {
      sub.addEventListener('click', () => {
        subs.forEach(s => s.classList.remove('selected'));
        sub.classList.add('selected');
        selSub = parseInt(sub.dataset.sub);
        updateImage();
      });
    });

    updateImage();
  });

});




// highlight nav links while scrolling
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    const top = window.scrollY;
    if (top >= sec.offsetTop - 200) current = sec.getAttribute('id');
  });
  navLinks.forEach(a => {
    a.classList.remove('active');
    if (a.getAttribute('href').includes(current)) a.classList.add('active');
  });
});



























window.addEventListener('load', () => {
  loadingScreen.style.opacity = 0;
  setTimeout(() => loadingScreen.style.display = 'none', 600);
});









// Animate Boost Cards on scroll
gsap.registerPlugin(ScrollTrigger);

gsap.from(".boost-card", {
    scrollTrigger: {
        trigger: ".boost-section",
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
    },
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power3.out"
});

































// Animate guidelines when visible on scroll
const guidelineItems = document.querySelectorAll('.guideline-item');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.2 });

guidelineItems.forEach(item => {
  observer.observe(item);
});





















