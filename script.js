(() => {
  const nav = document.querySelector("#site-nav");
  const toggle = document.querySelector(".nav-toggle");

  if (!nav || !toggle) return;

  const setCollapsed = (collapsed) => {
    nav.dataset.collapsed = collapsed ? "true" : "false";
    toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
  };

  setCollapsed(true);

  toggle.addEventListener("click", () => {
    const isCollapsed = nav.dataset.collapsed !== "false";
    setCollapsed(!isCollapsed);
  });

  nav.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    setCollapsed(true);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 560) {
      nav.dataset.collapsed = "false";
      toggle.setAttribute("aria-expanded", "true");
    } else {
      setCollapsed(true);
    }
  });
})();
