(() => {
  const key = "mdw-theme";
  const root = document.documentElement;
  let choice;
  let control;

  function readChoice() {
    try {
      choice = localStorage.getItem(key);
    } catch {
      // Keep the in-page choice when browser storage is unavailable.
    }
  }

  function applyTheme() {
    const dark = choice ? choice === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#16345a" : "#1d5fd1";
    if (control) {
      control.setAttribute("aria-checked", String(dark));
      control.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
  }

  readChoice();
  applyTheme();
  window.addEventListener("pageshow", () => {
    readChoice();
    applyTheme();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === key || event.key === null) {
      readChoice();
      applyTheme();
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    control = document.querySelector(".theme-switch");
    control.addEventListener("click", () => {
      choice = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(key, choice);
      } catch {
        // Switching still works for this page.
      }
      applyTheme();
    });
    applyTheme();
    control.hidden = false;
  });
})();
