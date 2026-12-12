import React from "react";
import ReactDOM from "react-dom/client";
import AppShell from "./components/AppShell.jsx";
import HomePage from "./pages/HomePage.jsx";
import "./styles/theme.css";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppShell currentPage="home">
      <HomePage />
    </AppShell>
  </React.StrictMode>,
);