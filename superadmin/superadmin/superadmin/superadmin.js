// =======================
// SUPERADMIN DASHBOARD JS
// =======================

// -------------------------------
// Sidebar collapse + hover behavior
// -------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const collapseBtn = document.getElementById("collapseBtn");
  const sidebar = document.querySelector(".sidebar");

  if (!collapseBtn || !sidebar) return;

  // initialize aria state
  const setAria = () => collapseBtn.setAttribute("aria-expanded", (!sidebar.classList.contains("collapsed")).toString());
  setAria();

  // click to toggle collapsed state
  collapseBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const nowCollapsed = sidebar.classList.toggle("collapsed");
    // remove any hover-expanded marker when user explicitly toggles closed
    sidebar.classList.remove("expanded-on-hover");
    // update icon
    const icon = collapseBtn.querySelector("i");
    if (icon) {
      icon.classList.toggle("fa-angle-left", !nowCollapsed);
      icon.classList.toggle("fa-angle-right", nowCollapsed);
    }
    setAria();
  });

  // hover: temporary expand when collapsed
  sidebar.addEventListener("mouseenter", () => {
    if (sidebar.classList.contains("collapsed")) {
      sidebar.classList.add("expanded-on-hover");
    }
  });
  sidebar.addEventListener("mouseleave", () => {
    if (sidebar.classList.contains("collapsed")) {
      sidebar.classList.remove("expanded-on-hover");
    }
  });

  // keyboard accessibility: Enter/Space toggles button
  collapseBtn.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter" || ev.key === " ") {
      ev.preventDefault();
      collapseBtn.click();
    }
  });
});

// Auto expand on hover like Canva
sidebar.addEventListener("mouseenter", () => {
  if (sidebar.classList.contains("collapsed")) {
    sidebar.classList.add("hovered");
  }
});
sidebar.addEventListener("mouseleave", () => {
  sidebar.classList.remove("hovered");
});

/* 
Navigation Section Switching
----------------------------
Each sidebar menu item opens its corresponding section
and updates the page title dynamically.
*/
const menuItems = document.querySelectorAll(".menu-item");
const sections = document.querySelectorAll(".section");

menuItems.forEach(item => {
  item.addEventListener("click", () => {
    menuItems.forEach(i => i.classList.remove("active"));
    item.classList.add("active");
    const target = item.getAttribute("data-section");
    sections.forEach(sec => {
      sec.classList.toggle("hidden", sec.id !== target + "Section");
    });
    document.querySelector(".page-title").textContent = item.textContent;
  });
});

// -------------------------------
// Navigation: show section matching sidebar buttons
// -------------------------------
document.addEventListener('DOMContentLoaded', () => {
  const menuItems = Array.from(document.querySelectorAll('.menu-item'));
  const sections = Array.from(document.querySelectorAll('.section'));
  const pageTitle = document.querySelector('.page-title');

  if (!menuItems.length || !sections.length) return;

  function showSectionByKey(key) {
    const targetId = `${key}Section`;
    sections.forEach(sec => {
      if (sec.id === targetId) {
        sec.classList.remove('hidden');
        sec.classList.add('active');
      } else {
        sec.classList.add('hidden');
        sec.classList.remove('active');
      }
    });
    // update menu active state
    menuItems.forEach(mi => mi.classList.toggle('active', mi.dataset.section === key));
    // update page title from the clicked item's label (span) or fallback to key
    const activeBtn = menuItems.find(m => m.dataset.section === key);
    pageTitle.textContent = activeBtn?.querySelector('span')?.textContent?.trim() || key;
    // clear any section-specific search input when switching
    const inputs = ['globalSearch','userSearch','docSearch'];
    inputs.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
  }

  // Attach click + keyboard handlers to sidebar buttons
  menuItems.forEach(btn => {
    btn.setAttribute('role', 'button');
    btn.setAttribute('tabindex', '0');

    btn.addEventListener('click', () => {
      const key = btn.dataset.section;
      if (key) showSectionByKey(key);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });

  // If URL contains hash like #users, open that section; otherwise default to dashboard
  const hashKey = (location.hash || '').replace('#','');
  const startKey = hashKey && menuItems.some(m=>m.dataset.section===hashKey) ? hashKey : 'dashboard';
  showSectionByKey(startKey);
});

/* 
Account Dropdown Toggle
-----------------------
Shows/hides the user dropdown when clicking the profile area.
*/
const account = document.querySelector(".account");
const accountDropdown = document.getElementById("accountDropdown");
account.addEventListener("click", () => {
  accountDropdown.classList.toggle("hidden");
});

/* 
Notification Dropdown Toggle
-----------------------------
Toggles the visibility of the activity/notification panel.
*/
const notifBtn = document.getElementById("notifBtn");
const notifDropdown = document.querySelector(".notif-dropdown");
notifBtn.addEventListener("click", () => {
  notifDropdown.classList.toggle("hidden");
});

// Logout Button (Basic Demo)
document.getElementById("logoutBtn").addEventListener("click", () => {
  alert("Logged out successfully!");
  location.reload();
});

/* 
Search Functionality
--------------------
Filters table rows in the Users and Documents sections 
as the user types in the search bar.
*/
function setupSearch(inputId, tableId) {
  const input = document.getElementById(inputId);
  const table = document.getElementById(tableId);
  input.addEventListener("keyup", () => {
    const filter = input.value.toLowerCase();
    const rows = table.querySelectorAll("tbody tr");
    rows.forEach(row => {
      row.style.display = row.textContent.toLowerCase().includes(filter)
        ? ""
        : "none";
    });
  });
}

// Attach search to user and document tables
setupSearch("userSearch", "usersTable");
setupSearch("docSearch", "docsTable");

/* 
Sorting Functionality
---------------------
Allows sorting by clicking on table headers or via dropdown.
Adds ascending/descending toggle icons.
*/
function setupSorting(tableId) {
  const table = document.getElementById(tableId);
  const headers = table.querySelectorAll("th");

  headers.forEach((header, index) => {
    header.addEventListener("click", () => {
      const rows = Array.from(table.querySelectorAll("tbody tr"));
      const asc = header.classList.toggle("asc");
      // Remove sort indicators from others
      headers.forEach(h => {
        if (h !== header) h.classList.remove("asc", "desc");
      });
      header.classList.toggle("desc", !asc);

      rows.sort((a, b) => {
        const aText = a.children[index].textContent.trim().toLowerCase();
        const bText = b.children[index].textContent.trim().toLowerCase();
        return asc ? aText.localeCompare(bText) : bText.localeCompare(aText);
      });

      table.querySelector("tbody").append(...rows);
    });
  });
}

// Apply sorting functionality
setupSorting("usersTable");
setupSorting("docsTable");

/* 
Dropdown Sorting (Google Drive Style)
-------------------------------------
Sorts the files by name (A-Z) or by date added.
*/
const sortDropdown = document.getElementById("sortDropdown");
sortDropdown.addEventListener("change", () => {
  const table = document.getElementById("docsTable");
  const rows = Array.from(table.querySelectorAll("tbody tr"));
  const tbody = table.querySelector("tbody");

  if (sortDropdown.value === "alpha") {
    // Sort alphabetically
    rows.sort((a, b) =>
      a.children[0].textContent.localeCompare(b.children[0].textContent)
    );
  } else if (sortDropdown.value === "date") {
    // Sort by date (assuming date column index 2)
    rows.sort((a, b) => {
      const dateA = new Date(a.children[2].textContent);
      const dateB = new Date(b.children[2].textContent);
      return dateB - dateA; // Most recent first
    });
  }

  tbody.append(...rows);
});

/* 
File Type Filtering
-------------------
Filters document table based on the chosen file type dropdown.
*/
const fileTypeDropdown = document.getElementById("fileTypeDropdown");
fileTypeDropdown.addEventListener("change", () => {
  const rows = document.querySelectorAll("#docsTable tbody tr");
  const selectedType = fileTypeDropdown.value;
  rows.forEach(row => {
    const type = row.children[3].textContent.toLowerCase();
    row.style.display =
      selectedType === "all" || type.includes(selectedType)
        ? ""
        : "none";
  });
});

/* 
Responsive Layout Adjustments
-----------------------------
Keeps search bar and activity button in correct place
when sidebar is collapsed.
*/
window.addEventListener("resize", () => {
  if (window.innerWidth < 900) {
    sidebar.classList.add("collapsed");
    mainContent.classList.add("expanded");
  } else {
    sidebar.classList.remove("collapsed");
    mainContent.classList.remove("expanded");
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const sidebar = document.querySelector(".sidebar");
  const collapseBtn = document.getElementById("collapseBtn");

  // Collapse toggle
  collapseBtn.addEventListener("click", () => {
    sidebar.classList.toggle("collapsed");

    const icon = collapseBtn.querySelector("i");
    icon.classList.toggle("fa-angle-left");
    icon.classList.toggle("fa-angle-right");
  });
});
