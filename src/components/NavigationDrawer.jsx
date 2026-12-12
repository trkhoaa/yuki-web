import "./NavigationDrawer.css";

const navigationItems = [
  { id: "home", label: "Home", href: "/", icon: "home" },
  { id: "dash", label: "Dashboard", href: "/dash/", icon: "dashboard" },
  { id: "account", label: "Account", href: "/account/", icon: "account" },
];

function NavigationIcon({ name }) {
  if (name === "home") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-5.2v-6.2H9.7V21H4.5a1 1 0 0 1-1-1z" />
      </svg>
    );
  }

  if (name === "dashboard") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
    </svg>
  );
}

export default function NavigationDrawer({
  isOpen,
  currentPage,
  onClose,
}) {
  return (
    <>
      <button
        className={"navigation-backdrop" + (isOpen ? " is-visible" : "")}
        type="button"
        onClick={onClose}
        aria-label="Đóng menu điều hướng"
        tabIndex={isOpen ? 0 : -1}
      />

      <aside
        className={"navigation-drawer" + (isOpen ? " is-open" : "")}
        id="site-navigation"
        aria-label="Điều hướng chính"
        aria-hidden={!isOpen}
      >
        <div className="navigation-drawer__heading">Điều hướng</div>

        <nav className="navigation-drawer__links">
          {navigationItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={
                "navigation-link" +
                (currentPage === item.id ? " is-active" : "")
              }
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              aria-current={currentPage === item.id ? "page" : undefined}
            >
              <NavigationIcon name={item.icon} />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="navigation-drawer__footer">Yuki Dashboard</div>
      </aside>
    </>
  );
}