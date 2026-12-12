import "./AccountPage.css";

export default function AccountPage() {
  return (
    <section className="account-page">
      <div className="account-page__heading">
        <span className="account-page__eyebrow">PERSONAL SETTINGS</span>
        <h1 className="page-heading">Tài khoản</h1>
        <p className="page-description">
          Quản lý thông tin đăng nhập và các thiết lập cá nhân của bạn.
        </p>
      </div>

      <div className="account-page__placeholder surface-card">
        <div className="account-page__avatar" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="8" r="3.5" />
            <path d="M4.8 20a7.2 7.2 0 0 1 14.4 0" />
          </svg>
        </div>
        <h2>Khu vực tài khoản</h2>
        <p>Đăng nhập Discord và quản lý tài khoản sẽ được tích hợp sau.</p>
      </div>
    </section>
  );
}