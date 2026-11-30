window.__theme = true; // lets each page know this file loaded

/* =====================================================================
   LureLock shared theme (read by the Tailwind CDN on EVERY page)
   Change a color or font here ONCE and the whole site updates.
   ===================================================================== */
if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          abyss: '#050b18',   // page background
          deep:  '#0a1630',   // panels
          tide:  '#0f2347',   // lighter panels / borders
          aqua:  '#4de1ff',   // main accent (correct answers, buttons)
          foam:  '#bdf3ff',   // light accent
          coral: '#ff5a5f',   // "bait" / danger accent (wrong answers)
          gold:  '#ffc857'    // "you missed this" accent
        },
        fontFamily: {
          display: ['Syne', 'system-ui', 'sans-serif'],
          sans: ['Inter', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace']
        }
      }
    }
  };
}

window.__theme = true; // lets each page know this file loaded

/* =====================================================================
   LureLock shared theme (read by the Tailwind CDN on EVERY page)
   Change a color or font here ONCE and the whole site updates.
   ===================================================================== */
if (window.tailwind) {
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          abyss: '#050b18',   // page background
          deep:  '#0a1630',   // panels
          tide:  '#0f2347',   // lighter panels / borders
          aqua:  '#4de1ff',   // main accent (correct answers, buttons)
          foam:  '#bdf3ff',   // light accent
          coral: '#ff5a5f',   // "bait" / danger accent (wrong answers)
          gold:  '#ffc857'    // "you missed this" accent
        },
        fontFamily: {
          display: ['Syne', 'system-ui', 'sans-serif'],
          sans: ['Inter', 'system-ui', 'sans-serif'],
          mono: ['JetBrains Mono', 'monospace']
        }
      }
    }
  };
}

/* =====================================================================
   Dark (Default) / Light Blue-Cyan Theme Switcher
   ===================================================================== */
(function () {
  const savedTheme = localStorage.getItem("lurelock-theme") || "dark";
  document.documentElement.setAttribute("data-theme", savedTheme);

  document.addEventListener("DOMContentLoaded", () => {
    const toggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    const themeLabel = document.getElementById("themeLabel");
    if (!toggleBtn) return;

    function updateButtonLabel(theme) {
      if (themeIcon) themeIcon.textContent = theme === "light" ? "🌙" : "☀️";
      if (themeLabel) themeLabel.textContent = theme === "light" ? "Dark Mode" : "Light Mode";
    }

    updateButtonLabel(savedTheme);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("lurelock-theme", next);
      updateButtonLabel(next);
    });
  });
})();
