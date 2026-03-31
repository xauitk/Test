document.addEventListener("DOMContentLoaded", () => {
  const menuIcon = document.getElementById("menu-icon");
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".navbar a");
  const reveals = document.querySelectorAll(".reveal");
  const counters = document.querySelectorAll("[data-counter]");
  const cursorGlow = document.querySelector(".cursor-glow");
  const loader = document.getElementById("siteLoader");

  if (menuIcon && navbar) {
    menuIcon.addEventListener("click", () => {
      menuIcon.classList.toggle("bx-x");
      navbar.classList.toggle("active");
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuIcon.classList.remove("bx-x");
      });
    });
  }

  if (typeof Typed !== "undefined") {
    new Typed(".text", {
      strings: ["Forex Trader", "Analyzer", "Web Developer"],
      typeSpeed: 80,
      backSpeed: 45,
      backDelay: 1200,
      loop: true,
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((item) => observer.observe(item));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.counter || 0);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 30));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = current;
        }, 35);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => counterObserver.observe(counter));

  function activateNav() {
    let current = "";
    sections.forEach((section) => {
      const top = window.scrollY;
      const offset = section.offsetTop - 140;
      const height = section.offsetHeight;
      if (top >= offset && top < offset + height) current = section.id;
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${current}`) {
        link.classList.add("active");
      }
    });
  }

  window.addEventListener("scroll", activateNav);
  activateNav();

  window.addEventListener("mousemove", (e) => {
    if (!cursorGlow) return;
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  window.addEventListener("load", () => {
    if (loader) {
      setTimeout(() => loader.classList.add("hidden"), 600);
    }
  });

  /* ===== TikTok Watermark Media ===== */
  const tiktokItems = [
    {
      type: "video",
      title: "Latest Analysis Video",
      caption: "TikTok video preview — click to play inside the page.",
      thumb: "4174812.jpg",
      embed: "https://www.tiktok.com/embed/v3/7519294685367731474"
    },
    {
      type: "image",
      title: "Image Post Preview",
      caption: "TikTok image slide preview — click to swipe images.",
      thumb: "5467393_1687 (1).jpg",
      images: ["5467393_1687 (1).jpg", "5757453.jpg", "4174812.jpg"]
    },
    {
      type: "video",
      title: "Trading Clip",
      caption: "Add your own TikTok embed link here.",
      thumb: "5757453.jpg",
      embed: "https://www.tiktok.com/embed/v3/7519904477224246535"
    },
    {
      type: "image",
      title: "Swipe Gallery",
      caption: "Add more image URLs to this gallery item.",
      thumb: "4174812.jpg",
      images: ["4174812.jpg", "5757453.jpg"]
    }
  ];

  const tiktokStage = document.querySelector("[data-tiktok-open-active]");
  const tiktokStageImage = document.querySelector("[data-tiktok-active-image]");
  const tiktokStrip = document.querySelector("[data-tiktok-strip]");
  const tiktokList = document.querySelector("[data-tiktok-list]");
  const tiktokModal = document.getElementById("tiktokMediaModal");
  const tiktokVideoWrap = document.querySelector("[data-tiktok-video-wrap]");
  const tiktokVideoFrame = document.querySelector("[data-tiktok-video-frame]");
  const tiktokGalleryWrap = document.querySelector("[data-tiktok-gallery-wrap]");
  const tiktokGalleryImage = document.querySelector("[data-tiktok-gallery-image]");
  const tiktokDots = document.querySelector("[data-tiktok-dots]");
  const tiktokOpenList = document.querySelector("[data-tiktok-open-list]");
  const tiktokClose = document.querySelector("[data-tiktok-close]");
  const tiktokPrev = document.querySelector("[data-tiktok-prev]");
  const tiktokNext = document.querySelector("[data-tiktok-next]");

  let activeTikTokIndex = 0;
  let activeGalleryIndex = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  function setActiveStrip(index) {
    const buttons = document.querySelectorAll(".tiktok-strip-item");
    buttons.forEach((btn, i) => btn.classList.toggle("active", i === index));
  }

  function updateStage(index) {
    const item = tiktokItems[index];
    if (!item || !tiktokStageImage) return;
    activeTikTokIndex = index;
    tiktokStageImage.src = item.thumb;
    tiktokStageImage.alt = item.title;
    setActiveStrip(index);
  }

  function renderTikTokLists() {
    if (!tiktokStrip || !tiktokList) return;

    tiktokStrip.innerHTML = tiktokItems.map((item, index) => `
      <button class="tiktok-strip-item ${index === 0 ? "active" : ""}" type="button" data-tiktok-select="${index}">
        <img src="${item.thumb}" alt="${item.title}">
        <span class="tiktok-strip-icon"><i class='bx ${item.type === "video" ? "bx-play" : "bx-images"}'></i></span>
      </button>
    `).join("");

    tiktokList.innerHTML = tiktokItems.map((item, index) => `
      <button class="tiktok-list-item" type="button" data-tiktok-open="${index}">
        <img src="${item.thumb}" alt="${item.title}">
        <div class="tiktok-list-copy">
          <h4>${item.title}</h4>
          <p>${item.caption}</p>
          <span>${item.type === "video" ? "Video Post" : "Image Post"}</span>
        </div>
      </button>
    `).join("");
  }

  function renderGalleryDots(images, currentIndex) {
    if (!tiktokDots) return;
    tiktokDots.innerHTML = images.map((_, index) =>
      `<span class="${index === currentIndex ? "active" : ""}"></span>`
    ).join("");
  }

  function showGalleryImage(item, imageIndex) {
    if (!item.images || !tiktokGalleryImage) return;
    const total = item.images.length;
    activeGalleryIndex = (imageIndex + total) % total;
    tiktokGalleryImage.src = item.images[activeGalleryIndex];
    tiktokGalleryImage.alt = `${item.title} ${activeGalleryIndex + 1}`;
    renderGalleryDots(item.images, activeGalleryIndex);
  }

  function openTikTokItem(index) {
    const item = tiktokItems[index];
    if (!item || !tiktokModal || !tiktokVideoWrap || !tiktokGalleryWrap) return;

    activeTikTokIndex = index;
    tiktokModal.classList.add("active");
    tiktokModal.setAttribute("aria-hidden", "false");

    if (item.type === "video") {
      tiktokGalleryWrap.classList.add("is-hidden");
      tiktokVideoWrap.classList.remove("is-hidden");
      if (tiktokVideoFrame) tiktokVideoFrame.src = item.embed;
    } else {
      tiktokVideoWrap.classList.add("is-hidden");
      tiktokGalleryWrap.classList.remove("is-hidden");
      if (tiktokVideoFrame) tiktokVideoFrame.src = "";
      showGalleryImage(item, 0);
    }
  }

  function closeTikTokModal() {
    if (!tiktokModal) return;
    tiktokModal.classList.remove("active");
    tiktokModal.setAttribute("aria-hidden", "true");
    if (tiktokVideoFrame) tiktokVideoFrame.src = "";
  }

  if (tiktokStage && tiktokStrip && tiktokList && tiktokModal) {
    renderTikTokLists();
    updateStage(0);

    tiktokStrip.addEventListener("click", (e) => {
      const button = e.target.closest("[data-tiktok-select]");
      if (!button) return;
      updateStage(Number(button.dataset.tiktokSelect));
    });

    tiktokStage.addEventListener("click", () => openTikTokItem(activeTikTokIndex));
    tiktokOpenList?.addEventListener("click", () => openTikTokItem(activeTikTokIndex));

    tiktokList.addEventListener("click", (e) => {
      const button = e.target.closest("[data-tiktok-open]");
      if (!button) return;
      openTikTokItem(Number(button.dataset.tiktokOpen));
    });

    tiktokClose?.addEventListener("click", closeTikTokModal);
    tiktokModal.addEventListener("click", (e) => {
      if (e.target === tiktokModal) closeTikTokModal();
    });

    tiktokPrev?.addEventListener("click", () => {
      const item = tiktokItems[activeTikTokIndex];
      if (item?.type === "image") showGalleryImage(item, activeGalleryIndex - 1);
    });

    tiktokNext?.addEventListener("click", () => {
      const item = tiktokItems[activeTikTokIndex];
      if (item?.type === "image") showGalleryImage(item, activeGalleryIndex + 1);
    });

    tiktokGalleryWrap?.addEventListener("touchstart", (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    tiktokGalleryWrap?.addEventListener("touchend", (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const item = tiktokItems[activeTikTokIndex];
      if (item?.type !== "image") return;
      if (touchStartX - touchEndX > 40) showGalleryImage(item, activeGalleryIndex + 1);
      if (touchEndX - touchStartX > 40) showGalleryImage(item, activeGalleryIndex - 1);
    }, { passive: true });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeTikTokModal();
      if (!tiktokModal.classList.contains("active")) return;
      const item = tiktokItems[activeTikTokIndex];
      if (item?.type !== "image") return;
      if (e.key === "ArrowRight") showGalleryImage(item, activeGalleryIndex + 1);
      if (e.key === "ArrowLeft") showGalleryImage(item, activeGalleryIndex - 1);
    });
  }

});
