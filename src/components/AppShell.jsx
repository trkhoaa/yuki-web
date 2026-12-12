import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import TopBar from "./TopBar.jsx";
import NavigationDrawer from "./NavigationDrawer.jsx";
import "./AppShell.css";

export default function AppShell({ children }) {
  const [isNavigationOpen, setIsNavigationOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsNavigationOpen(false);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <TopBar
        isNavigationOpen={isNavigationOpen}
        onMenuClick={() => setIsNavigationOpen((isOpen) => !isOpen)}
      />

      <NavigationDrawer
        isOpen={isNavigationOpen}
        onClose={() => setIsNavigationOpen(false)}
      />

      <main className="page-content">{children}</main>
    </div>
  );
}