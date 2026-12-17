(() => {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector("#menu");
  const setOpen = open => {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };
  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
  menu.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && menu.classList.contains("open")) { setOpen(false); toggle.focus(); }
  });

  const copy = document.querySelector("#copy-email");
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copy.dataset.email);
      copy.textContent = "Email copied";
    } catch {
      copy.textContent = copy.dataset.email;
    }
    setTimeout(() => { copy.textContent = "Copy email"; }, 4000);
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
})();
