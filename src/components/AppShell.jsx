import { useState } from "react";
import TopBar from "./TopBar.jsx";
import NavigationDrawer from "./NavigationDrawer.jsx";
import "./AppShell.css";

export default function AppShell({ children, currentPage }) {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);

  function closeNavigation() {
    setIsNavigationOpen(false);
  }

  return (
    <div className="app-shell">
      <TopBar onMenuClick={() => setIsNavigationOpen((open) => !open)} />

      <NavigationDrawer
        isOpen={isNavigationOpen}
        currentPage={currentPage}
        onClose={closeNavigation}
      />

      <main className="page-content">{children}</main>
    </div>
  );
}