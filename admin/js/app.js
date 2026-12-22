import { getAdminSession, logoutAdmin } from "./services/auth.js";
import { renderDashboard } from "./pages/dashboard.js";
import { renderDataCollection, setupDataCollectionEvents } from "./pages/data-collection.js";
import { renderPlaceholder } from "./pages/placeholder.js";
import { renderProperties, setupPropertiesEvents } from "./pages/properties.js";
import { renderUsers, setupUsersEvents } from "./pages/users.js";

const pages = {
  dashboard: {
    title: "Overview"
  },
  properties: {
    title: "Properties",
    heading: "Your property directory",
    description: "Create and maintain property profiles, activation dates, editions, and licensed limits.",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5l8-3 8 3v16M2 21h20M9 8h1m4 0h1m-6 4h1m4 0h1m-5 9v-4h4v4"/></svg>',
    tone: "orange"
  },
  "data-collection": {
    title: "Data collection",
    heading: "Collect saved property data",
    description: "Download property data in the same Excel workbook format used by the IDS modules.",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 19v2h16v-2"/></svg>',
    tone: "teal"
  },
  users: {
    title: "Users",
    heading: "People and access",
    description: "Create property user accounts and assign each account to one property.",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1.5a6.5 6.5 0 0 1 13 0V20zM16 5a3.5 3.5 0 0 1 0 6.8m2 2.2a5 5 0 0 1 3.5 4.5V20h-3"/></svg>',
    tone: "blue",
    emptyTitle: "Property user accounts",
    emptyText: "Create an account with a username, password, name, and property assignment. Module access follows the property."
  },
  modules: {
    title: "Module access",
    heading: "Module access is managed per property",
    description: "Choose an edition and assign add-on modules from the property's profile.",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/></svg>',
    tone: "violet",
    emptyTitle: "Manage assigned modules from Properties",
    emptyText: "Open a property and choose Edit to update its IDS version, add-on modules, activation date, and licensed limits."
  },
  "audit-logs": {
    title: "Audit logs",
    heading: "Activity and audit history",
    description: "Track important account, property, and module changes with a clear history.",
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h8l4 4v14H7zM15 3v5h5M10 13h6m-6 4h6M4 7v14h12"/></svg>',
    tone: "teal",
    emptyTitle: "Audit history is ready to build",
    emptyText: "There are no audit entries to display yet. Audit storage and secure event recording need to be implemented first."
  }
};

const navigationLinks = [...document.querySelectorAll("[data-page]")];
const pageTitle = document.querySelector("#page-title");
const pageContent = document.querySelector("#page-content");

function renderPage() {
  const requestedPage = window.location.hash.slice(1) || "dashboard";
  const pageKey = Object.prototype.hasOwnProperty.call(pages, requestedPage)
    ? requestedPage
    : "dashboard";
  const page = pages[pageKey];

  pageTitle.textContent = page.title;
  document.title = `${page.title} | IDS Admin | Fortune Next`;

  if (pageKey === "dashboard") {
    renderDashboard(pageContent);
  } else if (pageKey === "properties") {
    renderProperties(pageContent, page);
  } else if (pageKey === "data-collection") {
    renderDataCollection(pageContent, page);
  } else if (pageKey === "users") {
    renderUsers(pageContent, page);
  } else {
    renderPlaceholder(pageContent, page);
  }

  for (const link of navigationLinks) {
    if (link.dataset.page === pageKey) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function showAuthError(message) {
  pageContent.replaceChildren();
  const section = document.createElement("section");
  section.className = "empty-state";
  const heading = document.createElement("h2");
  heading.textContent = "Could not verify your admin session";
  const description = document.createElement("p");
  description.textContent = message;
  const link = document.createElement("a");
  link.className = "back-link";
  link.href = "/admin/login.html";
  link.textContent = "Return to admin sign in";
  section.append(heading, description, link);
  pageContent.append(section);
}

function setupSidebarExpansion() {
  const sidebar = document.querySelector(".sidebar");
  const layout = document.querySelector(".admin-layout");
  if (!sidebar || !layout) return;

  let timer;
  const expand = () => {
    clearTimeout(timer);
    timer = setTimeout(() => layout.classList.add("sidebar-expanded"), 120);
  };
  const collapse = () => {
    clearTimeout(timer);
    // stay open only for keyboard users, not after a mouse click on a link
    if (sidebar.matches(":hover") || sidebar.querySelector(":focus-visible")) return;
    layout.classList.remove("sidebar-expanded");
  };

  sidebar.addEventListener("mouseenter", expand);
  sidebar.addEventListener("mouseleave", collapse);
  sidebar.addEventListener("focusin", event => {
    if (event.target instanceof Element && event.target.matches(":focus-visible")) expand();
  });
  sidebar.addEventListener("focusout", event => {
    const next = event.relatedTarget;
    if (!(next instanceof Node) || !sidebar.contains(next)) collapse();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      clearTimeout(timer);
      layout.classList.remove("sidebar-expanded");
    }
  });
}

async function initializeAdminPanel() {
  try {
    const session = await getAdminSession();
    if (session?.account?.role !== "ids_admin") {
      window.location.replace("/admin/login.html");
      return;
    }

    const username = session.account.username;
    document.querySelector("#admin-username").textContent = username;
    document.querySelector("#admin-avatar").textContent = username.slice(0, 2).toUpperCase();
    document.querySelector("#admin-logout").addEventListener("click", async event => {
      const button = event.currentTarget;
      button.disabled = true;
      try {
        await logoutAdmin();
        window.location.replace("/admin/login.html");
      } catch (error) {
        showAuthError(error instanceof Error ? error.message : "Could not sign out. Please try again.");
        button.disabled = false;
      }
    });

    setupSidebarExpansion();
    setupPropertiesEvents(pageContent);
    setupDataCollectionEvents(pageContent);
    setupUsersEvents(pageContent);
    window.addEventListener("hashchange", renderPage);
    renderPage();
  } catch (error) {
    showAuthError(error instanceof Error ? error.message : "Could not connect to the sign-in service.");
  }
}

initializeAdminPanel();
