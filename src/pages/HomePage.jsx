import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  return (
    <section className="home-page">
      <div className="home-page__intro">
        <span className="home-page__eyebrow">DISCORD BOT · DASHBOARD</span>
        <h1 className="page-heading">
          Quản lý máy chủ Discord
          <br />
          cùng Yuki.
        </h1>
        <p className="page-description">
          Chào mừng đến với Yuki Dashboard. Đây sẽ là nơi bạn quản lý các máy
          chủ Discord, cấu hình bot và tài khoản của mình.
        </p>
        <div className="home-page__actions">
          <Link className="home-page__primary-link" to="/dash">
            Mở Dashboard
            <span aria-hidden="true">→</span>
          </Link>
          <Link className="home-page__secondary-link" to="/account">
            Tài khoản
          </Link>
        </div>
      </div>

      <div className="home-page__info surface-card">
        <div className="home-page__info-mark" aria-hidden="true">Y</div>
        <div>
          <h2>Yuki đang được xây dựng</h2>
          <p>
            Các chức năng quản lý bot sẽ được bổ sung theo từng giai đoạn. Giao
            diện này hiện là nền tảng ban đầu của website.
          </p>
        </div>
      </div>
    </section>
  );
}