document.addEventListener("DOMContentLoaded", () => {
  // 1. Année dynamique dans le pied de page
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Gestion du thème clair / sombre
  const themeToggle = document.getElementById("theme-toggle");

  /**
   * Applique le thème sélectionné et met à jour le bouton.
   * @param {"light" | "dark"} theme
   */
  function applyTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.documentElement.setAttribute("data-theme", "dark");
    } else {
      document.documentElement.removeAttribute("data-theme");
    }

    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀️" : "🌙";
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Activer le thème clair" : "Activer le thème sombre"
      );
      themeToggle.setAttribute(
        "title",
        isDark ? "Passer au thème clair" : "Passer au thème sombre"
      );
    }
  }

  const storedTheme = localStorage.getItem("theme");
  /** @type {"light" | "dark"} */
  const initialTheme = storedTheme === "dark" ? "dark" : "light";
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      /** @type {"light" | "dark"} */
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("theme", next);
    });
  }

  // 3. Recherche et filtre par plateforme (uniquement sur index.html)
  const searchInput = /** @type {HTMLInputElement | null} */ (
    document.getElementById("search-input")
  );
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = /** @type {NodeListOf<HTMLElement>} */ (
    document.querySelectorAll(".app-card")
  );
  const noResults = document.getElementById("no-results");

  if (!cards.length) return;

  let activeFilter = "all";

  function filterApps() {
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    cards.forEach((card) => {
      const platform = card.getAttribute("data-platform") || "";
      const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
      const text = (card.textContent || "").toLowerCase();

      const matchesPlatform = activeFilter === "all" || platform === activeFilter;
      const matchesSearch =
        !query || keywords.includes(query) || text.includes(query);

      if (matchesPlatform && matchesSearch) {
        card.style.display = "flex";
        visibleCount++;
      } else {
        card.style.display = "none";
      }
    });

    if (noResults) {
      noResults.hidden = visibleCount > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterApps);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.getAttribute("data-filter") || "all";
      filterApps();
    });
  });
});
