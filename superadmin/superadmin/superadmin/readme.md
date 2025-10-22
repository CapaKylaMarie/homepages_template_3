# TransparaTech Superadmin Dashboard

A **student-friendly, responsive admin dashboard** built using **HTML, CSS, and JavaScript**.  
It includes collapsible side navigation, interactive sections, search and sorting tools,  
and a modern Canva-style hover sidebar.

---

## Features

**Collapsible Sidebar** — Click or hover to expand (like Canva’s UI).  
**Dynamic Section Navigation** — Switch between pages (Dashboard, Users, Documents, etc.).  
**Search & Filter Tools** — Quickly find users or files using real-time filtering.  
**Sortable Tables** — Sort by name, date, or file type with one click.  
**Activity & Account Dropdowns** — Manage user actions and notifications easily.  
**Clean Organization Section** — Displays updated orgs without member counts.  
**Responsive Design** — Adjusts layout automatically for smaller screens.

---

## Technologies Used

| Tool | Purpose |
|------|----------|
| **HTML5** | Structure of the dashboard |
| **CSS3** | Styling and responsive design |
| **JavaScript (Vanilla)** | Sidebar logic, search, sorting, filtering |
| **Font Awesome** | Icons for menu and buttons |
| **Google Fonts (Plus Jakarta Sans)** | Typography |

---

## Folder Structure
superadmin-dashboard/
│
├── index.html # Main HTML layout
├── style.css # Styling and color palette (blue theme)
├── script.js # JS logic for interactivity
└── assets

## How It Works (Quick Summary)

- **Sidebar Toggle:**  
  Controlled by `collapseBtn` in `script.js`, toggling `.collapsed` and `.expanded-on-hover` classes.  
  Hover automatically expands the sidebar when collapsed.

- **Section Switching:**  
  Each `.menu-item` uses a `data-section` attribute that reveals the matching content `<section>`.

- **Search & Sorting:**  
  `setupSearch()` filters rows in real-time; `setupSorting()` enables ascending/descending sorting.

- **Dropdowns:**  
  Notification and account dropdowns are toggled via `.hidden` class.

- **Responsive Behavior:**  
  Auto-collapses sidebar under 900px width for better mobile experience.

---

## Credits

Developed for the **TransparaTech Superadmin Dashboard**  
by the PUP Sta. Maria Campus community — designed for transparency, usability, and student collaboration.