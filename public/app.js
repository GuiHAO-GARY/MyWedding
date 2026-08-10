// ---- 背景音乐：首次触屏尝试自动播放，悬浮按钮手动开关 ----
(function () {
  const bgm = document.getElementById("bgm");
  const btn = document.getElementById("music-toggle");
  let playing = false;

  function play() {
    bgm.play().then(() => {
      playing = true;
      btn.classList.add("is-playing");
    }).catch(() => {});
  }

  function pause() {
    bgm.pause();
    playing = false;
    btn.classList.remove("is-playing");
  }

  function toggle() {
    playing ? pause() : play();
  }

  document.addEventListener("touchstart", function unlock() {
    play();
    document.removeEventListener("touchstart", unlock);
  }, { once: true });

  btn.addEventListener("click", toggle);
  btn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    }
  });
})();

// ---- 各 section 滚动进场淡入/上滑 ----
document.querySelectorAll(".reveal").forEach(el => {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = 1;
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .08 });
  el.style.opacity = 0;
  el.style.transform = "translateY(24px)";
  el.style.transition = "opacity .8s ease, transform .8s ease";
  observer.observe(el);
});

// ---- 倒计时 ----
(function () {
  const countdownEl = document.getElementById("countdown");
  if (!countdownEl) return;

  const target = new Date(countdownEl.dataset.target).getTime();
  const units = {
    days: countdownEl.querySelector('[data-unit="days"]'),
    hours: countdownEl.querySelector('[data-unit="hours"]'),
    minutes: countdownEl.querySelector('[data-unit="minutes"]'),
    seconds: countdownEl.querySelector('[data-unit="seconds"]')
  };

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function tick() {
    const diff = target - Date.now();
    if (diff <= 0) {
      units.days.textContent = "00";
      units.hours.textContent = "00";
      units.minutes.textContent = "00";
      units.seconds.textContent = "00";
      clearInterval(timer);
      return;
    }
    const totalSeconds = Math.floor(diff / 1000);
    units.days.textContent = pad(Math.floor(totalSeconds / 86400));
    units.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    units.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    units.seconds.textContent = pad(totalSeconds % 60);
  }

  tick();
  const timer = setInterval(tick, 1000);
})();

// ---- 婚纱照左右滑动展示 ----
(function () {
  const track = document.getElementById("carouselTrack");
  if (!track) return;

  const slides = Array.from(track.children);
  const dotsWrap = document.getElementById("carouselDots");
  const prevBtn = document.getElementById("carouselPrev");
  const nextBtn = document.getElementById("carouselNext");
  let currentIndex = 0;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "dot";
    dot.setAttribute("aria-label", `第 ${i + 1} 张，共 ${slides.length} 张`);
    dot.addEventListener("click", () => scrollToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function setActive(index) {
    currentIndex = index;
    dots.forEach((d, i) => d.classList.toggle("active", i === index));
  }

  function scrollToSlide(index) {
    const clamped = Math.max(0, Math.min(slides.length - 1, index));
    track.scrollTo({ left: slides[clamped].offsetLeft, behavior: "smooth" });
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = slides.indexOf(entry.target);
        if (idx !== -1) setActive(idx);
      }
    });
  }, { root: track, threshold: .6 });
  slides.forEach(s => observer.observe(s));
  setActive(0);

  prevBtn.addEventListener("click", () => scrollToSlide(currentIndex - 1));
  nextBtn.addEventListener("click", () => scrollToSlide(currentIndex + 1));
})();
