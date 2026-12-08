
import { Bell, Search, Menu } from "lucide-react";
import Sidebar from "./Sidebar.jsx";
import MobileNav from "./MobileNav.jsx";

function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />

      <div className="app-main">
        <header className="app-header">
          <div className="mobile-brand">
            <span className="mobile-brand-mark">C</span>
            <strong>ClassNest</strong>
          </div>

          <div className="header-search">
            <Search size={18} />
            <span>Search your workspace...</span>
            <kbd>⌘ K</kbd>
          </div>

          <div className="header-actions">
            <button
              className="icon-button mobile-menu-button"
              aria-label="Open menu"
            >
              <Menu size={21} />
            </button>

            <button
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            <div className="header-avatar">S</div>
          </div>
        </header>

        <main className="page-content">
          {children}
        </main>
      </div>

      <MobileNav />
    </div>
  );
}

export default AppLayout;
            
