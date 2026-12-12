import { Link } from "react-router-dom";
import "./TopBar.css";

export default function TopBar({ isNavigationOpen, onMenuClick }) {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <button
          className="icon-button top-bar__menu"
          type="button"
          onClick={onMenuClick}
          aria-label={isNavigationOpen ? "Đóng điều hướng" : "Mở điều hướng"}
          aria-expanded={isNavigationOpen}
          aria-controls="site-navigation"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {isNavigationOpen ? (
              <path d="m6 6 12 12M18 6 6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>

        <Link className="top-bar__brand" to="/" aria-label="Yuki - Trang chủ">
          <span className="top-bar__brand-mark">Y</span>
          <span>Yuki</span>
        </Link>

        <Link
          className="icon-button top-bar__account"
          to="/account"
          aria-label="Tài khoản"
          title="Tài khoản"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
          </svg>
        </Link>
      </div>
    </header>
  );
}