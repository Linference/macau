(() => {
  "use strict";

  const header = document.querySelector(".site-header");
  const progress = document.querySelector(".page-progress span");
  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const toast = document.querySelector("#toast");
  const year = document.querySelector("#year");

  const routeData = {
    day1: {
      number: "01",
      theme: "OLD TOWN / 旧城初见",
      note: "给自己留一小时，不安排任何事。澳门最好的风景，经常出现在计划之外。",
      stops: [
        ["09:00", "议事亭前地", "从黑白碎石的波浪纹开始，趁人少看一遍南欧立面。"],
        ["10:30", "大三巴牌坊", "沿着石阶上行，顺路逛大炮台和澳门博物馆。"],
        ["12:30", "福隆新街", "在老街吃一顿简单的午饭，再买一袋杏仁饼。"],
        ["15:00", "恋爱巷与岗顶", "穿过彩色窄巷，去岗顶剧院坐一会儿，看旧城屋顶。"],
        ["19:00", "旧城夜食", "把晚餐留在街边，听店铺铁闸一扇扇落下。"],
      ],
    },
    day2: {
      number: "02",
      theme: "BAY WIND / 海风与岛",
      note: "第二天把视线拉远一点。海风会让昨天走过的街巷，在脑海里重新拼起来。",
      stops: [
        ["08:30", "妈阁庙", "在香火和树影之间醒来，听一段比城市更慢的声音。"],
        ["10:30", "西望洋山", "沿山路看南湾与内港，给相机留几张留白。"],
        ["13:00", "氹仔旧城区", "午后逛薄荷绿的老房子，慢慢找一家本地茶室。"],
        ["16:30", "路氹海湾", "让下午的光落在水面上，顺便看看城市另一面的尺度。"],
        ["20:00", "澳门塔南湾", "等塔身亮起来，再决定今晚要不要继续走。"],
      ],
    },
    day3: {
      number: "03",
      theme: "AFTER DARK / 夜色收尾",
      note: "最后一天不用把每个空格填满。带走一段味道，和一张属于自己的夜景。",
      stops: [
        ["09:30", "一只葡挞", "把早餐交给酥皮和焦糖边，配一杯热咖啡。"],
        ["11:00", "黑沙海滩", "去岛的另一端吹风，让行程从人群里暂时退出来。"],
        ["15:00", "大炮台公园", "俯瞰旧城屋顶，再回到熟悉的石板路上。"],
        ["18:00", "最后一顿饭", "选一道没吃过的菜，给这趟旅行留一个新味道。"],
        ["21:00", "南湾散步", "看灯光在水里慢慢碎掉，带着余韵离开。"],
      ],
    },
  };

  const routeNumber = document.querySelector("#route-day-number");
  const routeTheme = document.querySelector("#route-day-theme");
  const routeList = document.querySelector("#route-list");
  const routeNote = document.querySelector("#route-note-copy");

  function setScrolledState() {
    const scrolled = window.scrollY > 24;
    header?.classList.toggle("is-scrolled", scrolled);
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${percentage}%`;
  }

  function closeMobileMenu() {
    siteNav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  function toggleMobileMenu() {
    if (!siteNav || !menuToggle) return;
    const open = !siteNav.classList.contains("is-open");
    siteNav.classList.toggle("is-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  }

  function renderRoute(dayKey) {
    const route = routeData[dayKey];
    if (!route || !routeList) return;

    routeNumber.textContent = route.number;
    routeTheme.textContent = route.theme;
    routeNote.textContent = route.note;
    routeList.innerHTML = route.stops
      .map(
        ([time, title, description], index) => `
          <li class="route-stop" style="animation-delay: ${index * 60}ms">
            <time>${time}</time>
            <strong>${title}</strong>
            <p>${description}</p>
          </li>
        `,
      )
      .join("");

    document.querySelectorAll(".route-tab").forEach((tab) => {
      const active = tab.dataset.day === dayKey;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  const lightbox = document.querySelector("#lightbox");
  const lightboxImage = document.querySelector("#lightbox-image");
  const lightboxSubtitle = document.querySelector("#lightbox-subtitle");
  const lightboxTitle = document.querySelector("#lightbox-title");
  const lightboxDescription = document.querySelector("#lightbox-description");
  const lightboxCredit = document.querySelector("#lightbox-credit");
  const lightboxSource = document.querySelector("#lightbox-source");
  const lightboxClose = document.querySelector(".lightbox-close");

  function openLightbox(card) {
    if (!lightbox || !card) return;
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.dataset.title || "澳门旅行照片";
    lightboxSubtitle.textContent = card.dataset.subtitle || "MACAU NOTE";
    lightboxTitle.textContent = card.dataset.title || "澳门的一页风景";
    lightboxDescription.textContent = card.dataset.description || "把时间留给一段风景。";
    lightboxCredit.textContent = `图片：${card.dataset.credit || "Wikimedia Commons"}`;
    lightboxSource.href = card.dataset.source || "https://commons.wikimedia.org/";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
    requestAnimationFrame(() => lightbox.classList.add("is-open"));
    window.setTimeout(() => lightboxClose?.focus(), 50);
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.classList.remove("is-open");
    document.body.classList.remove("lightbox-open");
    window.setTimeout(() => {
      lightbox.hidden = true;
      lightboxImage.removeAttribute("src");
    }, 280);
  }

  function setupReveal() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 },
    );
    elements.forEach((element) => observer.observe(element));
  }

  menuToggle?.addEventListener("click", toggleMobileMenu);
  siteNav?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobileMenu));
  window.addEventListener("scroll", setScrolledState, { passive: true });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 860) closeMobileMenu();
  });

  document.querySelectorAll(".route-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderRoute(tab.dataset.day));
  });

  document.querySelectorAll("[data-gallery]").forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((element) => {
    element.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
      closeMobileMenu();
    }
  });

  document.querySelector("#route-save")?.addEventListener("click", () => {
    try {
      localStorage.setItem("macau-route-saved", "true");
    } catch {
      // The toast still gives feedback when storage is unavailable.
    }
    showToast("路线已收藏在本机");
  });

  if (year) year.textContent = String(new Date().getFullYear());
  renderRoute("day1");
  setScrolledState();
  setupReveal();
})();
