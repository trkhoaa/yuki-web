import React from "react";
import ReactDOM from "react-dom/client";
import AppShell from "../src/components/AppShell.jsx";
import DashboardPage from "./DashboardPage.jsx";
import "../src/styles/theme.css";
import "../src/styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppShell currentPage="dash">
      <DashboardPage />
    </AppShell>
  </React.StrictMode>,
);