import "./TopBar.css";

export default function TopBar({ onMenuClick }) {
  return (
    <header className="top-bar">
      <div className="top-bar__inner">
        <button
          className="icon-button top-bar__menu"
          type="button"
          onClick={onMenuClick}
          aria-label="Mở điều hướng"
          aria-controls="site-navigation"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>

        <a className="top-bar__brand" href="/" aria-label="Yuki - Trang chủ">
          <span className="top-bar__brand-mark">Y</span>
          <span>Yuki</span>
        </a>

        <a
          className="icon-button top-bar__account"
          href="/account/"
          aria-label="Tài khoản"
          title="Tài khoản"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
          </svg>
        </a>
      </div>
    </header>
  );
}