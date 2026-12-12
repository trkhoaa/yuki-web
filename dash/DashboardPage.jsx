import "./DashboardPage.css";

export default function DashboardPage() {
  return (
    <section className="dashboard-page">
      <div className="dashboard-page__heading">
        <span className="dashboard-page__eyebrow">YUKI CONTROL PANEL</span>
        <h1 className="page-heading">Dashboard</h1>
        <p className="page-description">
          Chọn máy chủ Discord để bắt đầu quản lý cấu hình bot. Các chức năng
          sẽ được phát triển ở những bước tiếp theo.
        </p>
      </div>

      <div className="dashboard-page__placeholder surface-card">
        <div className="dashboard-page__placeholder-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
          </svg>
        </div>
        <h2>Khu vực quản lý bot</h2>
        <p>Phần chọn máy chủ và các công cụ quản lý sẽ được thêm sau.</p>
      </div>
    </section>
  );
}