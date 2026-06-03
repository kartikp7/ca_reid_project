const revealItems = [...document.querySelectorAll(".reveal")];
const navLinks = [...document.querySelectorAll(".nav-links a")];
const sectionMap = new Map(
  navLinks
    .map((link) => {
      const id = link.getAttribute("href")?.replace("#", "");
      const section = id ? document.getElementById(id) : null;
      return section ? [section, link] : null;
    })
    .filter(Boolean)
);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }
      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) {
      return;
    }

    navLinks.forEach((link) => link.classList.remove("is-active"));
    const activeLink = sectionMap.get(visible.target);
    if (activeLink) {
      activeLink.classList.add("is-active");
    }
  },
  {
    threshold: 0.3,
    rootMargin: "-18% 0px -55% 0px",
  }
);

sectionMap.forEach((_, section) => sectionObserver.observe(section));

const methodTabs = [...document.querySelectorAll(".method-tab")];
const methodDetailImage = document.getElementById("method-detail-image");
const methodDetailDescription = document.getElementById("method-detail-description");

methodTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const imageSrc = tab.dataset.methodImage;
    if (!imageSrc || !methodDetailImage) {
      return;
    }

    methodTabs.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("is-selected");
    tab.setAttribute("aria-selected", "true");
    methodDetailImage.src = imageSrc;
    methodDetailImage.alt = tab.dataset.methodAlt || "";
    if (methodDetailDescription) {
      methodDetailDescription.textContent = tab.dataset.methodDescription || "";
    }
  });
});

const attributeTabs = [...document.querySelectorAll(".attribute-tab")];
const attributeExampleImage = document.getElementById("attribute-example-image");

attributeTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const imageSrc = tab.dataset.attributeImage;
    if (!imageSrc || !attributeExampleImage) {
      return;
    }

    attributeTabs.forEach((item) => {
      item.classList.remove("is-selected");
      item.setAttribute("aria-selected", "false");
    });

    tab.classList.add("is-selected");
    tab.setAttribute("aria-selected", "true");
    attributeExampleImage.src = imageSrc;
    attributeExampleImage.alt = tab.dataset.attributeAlt || "";
  });
});
