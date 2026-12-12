import yukiAvatar from "../../916F35EE-AC4C-44E6-8C5D-6902C69246E2.gif";
import "./TopBar.css";

const YUKI_DOCUMENTATION_URL = "https://github.com/trkhoaa/yuki-bot#readme";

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
          <img
            className="top-bar__brand-avatar"
            src={yukiAvatar}
            alt="Yuki Bot"
            width="34"
            height="34"
          />
          <span>Yuki</span>
        </a>

        <a
          className="icon-button top-bar__account"
          href={YUKI_DOCUMENTATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Tài liệu Yuki"
          title="Tài liệu"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6.5 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5z" />
            <path d="M14.5 3.8V8h4M9 12h7M9 15.5h7" />
          </svg>
        </a>
      </div>
    </header>
  );
}