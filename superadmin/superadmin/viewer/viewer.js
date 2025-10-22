// ==============================
// Viewer JS 
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const collapseBtn = document.getElementById("collapseBtn");
  const menuItems = Array.from(document.querySelectorAll(".menu-item"));
  const sections = Array.from(document.querySelectorAll(".section"));
  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");

  // Initialize collapse state from localStorage
  const stored = localStorage.getItem("viewer_sidebar_collapsed");
  if (stored === "true") sidebar.classList.add("collapsed");

  // Update aria-expanded
  const setAria = () =>
    collapseBtn.setAttribute(
      "aria-expanded",
      (!sidebar.classList.contains("collapsed")).toString()
    );
  setAria();

  // Collapse button click
  collapseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nowCollapsed = sidebar.classList.toggle("collapsed");
    sidebar.classList.remove("expanded-on-hover");
    setAria();

    const icon = collapseBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("bx-chevrons-left", !nowCollapsed);
      icon.classList.toggle("bx-chevrons-right", nowCollapsed);
    }
    localStorage.setItem("viewer_sidebar_collapsed", nowCollapsed ? "true" : "false");
  });

  // Hover expand
  sidebar.addEventListener("mouseenter", () => {
    if (sidebar.classList.contains("collapsed")) sidebar.classList.add("expanded-on-hover");
  });
  sidebar.addEventListener("mouseleave", () => {
    if (sidebar.classList.contains("collapsed")) sidebar.classList.remove("expanded-on-hover");
  });

  // Accessible keyboard toggle
  collapseBtn.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      collapseBtn.click();
    }
  });

  // Section switching
  function showSection(key) {
    const targetId = key + "Section";
    sections.forEach((sec) => {
      if (sec.id === targetId) sec.classList.remove("hidden");
      else sec.classList.add("hidden");
    });
    menuItems.forEach((mi) =>
      mi.classList.toggle("active", mi.dataset.section === key)
    );

    const pageTitle = document.querySelector(".page-title");
    const activeBtn = menuItems.find((m) => m.dataset.section === key);
    if (pageTitle)
      pageTitle.textContent =
        activeBtn?.querySelector("span")?.textContent || key;

    const gs = document.getElementById("globalSearch");
    if (gs) gs.value = "";
  }

  // Menu item click events
  menuItems.forEach((btn) => {
    btn.setAttribute("role", "button");
    btn.setAttribute("tabindex", "0");
    btn.addEventListener("click", () => showSection(btn.dataset.section));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // Default section
  const hashKey = (location.hash || "").replace("#", "");
  const start =
    hashKey && menuItems.some((m) => m.dataset.section === hashKey)
      ? hashKey
      : "dashboard";
  showSection(start);

  // =========================
  // PROFILE DROPDOWN (like FB)
  // =========================
  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle("visible");
    });

    document.addEventListener("click", (e) => {
      if (!profileDropdown.contains(e.target) && e.target !== profileBtn) {
        profileDropdown.classList.remove("visible");
      }
    });

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        alert("Logged out successfully!");
        location.reload();
      });
    }
  }

  // =========================
  // DOCUMENT FILTERS + SEARCH
  // =========================
  const docFilterBtns = Array.from(document.querySelectorAll(".filter"));
  const docCards = Array.from(document.querySelectorAll(".doc-card"));
  const docsSearch = document.getElementById("docsSearch");
  const globalSearch = document.getElementById("globalSearch");

  // Filter buttons
  docFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      docFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tag = btn.id.replace("filter-", "");
      docCards.forEach((card) => {
        card.style.display =
          tag === "all" || card.dataset.tag === tag ? "flex" : "none";
      });
    });
  });

  // Documents search
  docsSearch &&
    docsSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      docCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? "flex" : "none";
      });
    });

  // Global search
  globalSearch &&
    globalSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      const visibleSection = document.querySelector(".section:not(.hidden)");
      if (!visibleSection) return;

      if (visibleSection.id === "documentsSection") {
        docCards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(q) ? "flex" : "none";
        });
      } else if (visibleSection.id === "dashboardSection") {
        const posts = Array.from(document.querySelectorAll(".post-card"));
        posts.forEach((p) => {
          p.style.display = p.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      }
    });
});
// ==============================
// Viewer JS (Cleaned & Fixed)
// ==============================
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.getElementById("sidebar");
  const collapseBtn = document.getElementById("collapseBtn");
  const menuItems = Array.from(document.querySelectorAll(".menu-item"));
  const sections = Array.from(document.querySelectorAll(".section"));
  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");

  // =========================
  // SIDEBAR COLLAPSE
  // =========================
  const stored = localStorage.getItem("viewer_sidebar_collapsed");
  if (stored === "true") sidebar.classList.add("collapsed");

  const setAria = () =>
    collapseBtn.setAttribute(
      "aria-expanded",
      (!sidebar.classList.contains("collapsed")).toString()
    );
  setAria();

  collapseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nowCollapsed = sidebar.classList.toggle("collapsed");
    sidebar.classList.remove("expanded-on-hover");
    setAria();

    const icon = collapseBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("bx-chevrons-left", !nowCollapsed);
      icon.classList.toggle("bx-chevrons-right", nowCollapsed);
    }
    localStorage.setItem("viewer_sidebar_collapsed", nowCollapsed ? "true" : "false");
  });

  sidebar.addEventListener("mouseenter", () => {
    if (sidebar.classList.contains("collapsed"))
      sidebar.classList.add("expanded-on-hover");
  });
  sidebar.addEventListener("mouseleave", () => {
    if (sidebar.classList.contains("collapsed"))
      sidebar.classList.remove("expanded-on-hover");
  });

  // =========================
  // SECTION SWITCHING
  // =========================
  function showSection(key) {
    const targetId = key + "Section";
    sections.forEach((sec) => {
      if (sec.id === targetId) sec.classList.remove("hidden");
      else sec.classList.add("hidden");
    });
    menuItems.forEach((mi) =>
      mi.classList.toggle("active", mi.dataset.section === key)
    );

    const pageTitle = document.querySelector(".page-title");
    const activeBtn = menuItems.find((m) => m.dataset.section === key);
    if (pageTitle)
      pageTitle.textContent =
        activeBtn?.querySelector("span")?.textContent || key;

    const gs = document.getElementById("globalSearch");
    if (gs) gs.value = "";
  }

  menuItems.forEach((btn) => {
    btn.setAttribute("role", "button");
    btn.setAttribute("tabindex", "0");
    btn.addEventListener("click", () => showSection(btn.dataset.section));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        btn.click();
      }
    });
  });

  const hashKey = (location.hash || "").replace("#", "");
  const start =
    hashKey && menuItems.some((m) => m.dataset.section === hashKey)
      ? hashKey
      : "dashboard";
  showSection(start);

  // =========================
  // PROFILE DROPDOWN
  // =========================
 document.addEventListener("DOMContentLoaded", () => {
  const profileIcon = document.getElementById("profileIcon");
  const profileDropdown = document.getElementById("profileDropdown");
  const logoutBtn = document.getElementById("logoutBtn");

  profileIcon.addEventListener("click", () => {
    profileDropdown.classList.toggle("visible");
  });

  document.addEventListener("click", (e) => {
    if (!profileIcon.contains(e.target) && !profileDropdown.contains(e.target)) {
      profileDropdown.classList.remove("visible");
    }
  });

  logoutBtn.addEventListener("click", () => {
    alert("You have been logged out.");
    // window.location.href = "login.html";
  });
});

  // =========================
  // DOCUMENT FILTERS + SEARCH
  // =========================
  const docFilterBtns = Array.from(document.querySelectorAll(".filter"));
  const docCards = Array.from(document.querySelectorAll(".doc-card"));
  const docsSearch = document.getElementById("docsSearch");
  const globalSearch = document.getElementById("globalSearch");

  docFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      docFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const tag = btn.id.replace("filter-", "");
      docCards.forEach((card) => {
        card.style.display =
          tag === "all" || card.dataset.tag === tag ? "flex" : "none";
      });
    });
  });

  docsSearch &&
    docsSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      docCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(q) ? "flex" : "none";
      });
    });

  globalSearch &&
    globalSearch.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      const visibleSection = document.querySelector(".section:not(.hidden)");
      if (!visibleSection) return;

      if (visibleSection.id === "documentsSection") {
        docCards.forEach((card) => {
          const text = card.textContent.toLowerCase();
          card.style.display = text.includes(q) ? "flex" : "none";
        });
      } else if (visibleSection.id === "dashboardSection") {
        const posts = Array.from(document.querySelectorAll(".post-card"));
        posts.forEach((p) => {
          p.style.display = p.textContent.toLowerCase().includes(q)
            ? ""
            : "none";
        });
      }
    });

  // =========================
  // VIEW & DOWNLOAD FUNCTIONALITY
  // =========================
  const files = {
    "Annual Expense Statement": {
      url: "#",
      description:
        "This document contains the annual breakdown of expenses for the fiscal year 2023. It includes categorized spending reports and summary analysis.",
    },
    "Fund & Asset Turnover - Semester 1": {
      url: "#",
      description:
        "The Fund & Asset Turnover report for Semester 1, outlining performance and allocation across all asset classes.",
    },
    "Q3 Official Receipt File": {
      url: "#",
      description:
        "This file includes scanned official receipts for Q3 2023, verified for audit and compliance documentation.",
    },
  };

  document.querySelectorAll(".view-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const title = e.target
        .closest(".doc-card")
        .querySelector(".doc-title").textContent;
      openViewerModal(title, files[title]);
    });
  });

  document.querySelectorAll(".download-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const title = e.target
        .closest(".doc-card")
        .querySelector(".doc-title").textContent;
      const fileData = files[title];
      const link = document.createElement("a");
      link.href = fileData.url;
      link.download = title + ".pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
  });
});

// ==============================
// MODAL VIEWER (Title + Description + File Placeholder)
// ==============================
// VIEW DOCUMENT MODAL LOGIC
document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("documentModal");
  const closeModal = document.getElementById("closeModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");

  // Open modal when View button is clicked
  document.querySelectorAll(".view-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const title = button.getAttribute("data-title");
      const description = button.getAttribute("data-description");

      modalTitle.textContent = title;
      modalDescription.textContent = description;
      modal.style.display = "flex"; // Show modal
    });
  });

  // Close when clicking the X button
  closeModal.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close when clicking outside modal
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});


// Handle Download button click
document.addEventListener("DOMContentLoaded", () => {
  const downloadBtns = document.querySelectorAll(".download-btn");

  downloadBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const fileUrl = btn.getAttribute("data-file");
      if (fileUrl) {
        // Redirect user to the PDF (opens in new tab)
        window.open(fileUrl, "_blank");
      } else {
        alert("File not found. Please try again later.");
      }
    });
  });
});
