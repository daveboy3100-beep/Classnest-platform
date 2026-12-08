
import {
  LayoutDashboard,
  BookOpen,
  Library,
  ClipboardList,
  CalendarDays,
  Users,
  Settings,
  HelpCircle,
  GraduationCap,
  ChevronLeft
} from "lucide-react";

const mainLinks = [
  { label: "Dashboard", icon: LayoutDashboard, href: "#dashboard" },
  { label: "AI Study Assistant", icon: BookOpen, href: "#study" },
  { label: "Notes Library", icon: Library, href: "#notes" },
  { label: "Examination Centre", icon: ClipboardList, href: "#exams" },
  { label: "Productivity", icon: CalendarDays, href: "#productivity" },
  { label: "Community", icon: Users, href: "#community" }
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={23} />
        </div>
        <span>ClassNest</span>
        <button className="sidebar-collapse" aria-label="Collapse sidebar">
          <ChevronLeft size={18} />
        </button>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-heading">WORKSPACE</p>

        <nav className="sidebar-links">
          {mainLinks.map((link) => {
            const Icon = link.icon;

            return (
              <a
                key={link.label}
                href={link.href}
                className={`sidebar-link ${
                  link.label === "Dashboard" ? "active" : ""
                }`}
              >
                <Icon size={19} strokeWidth={1.8} />
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>
      </div>

      <div className="sidebar-bottom">
        <a href="#help" className="sidebar-link">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </a>

        <a href="#settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </a>

        <div className="sidebar-profile">
          <div className="profile-avatar">S</div>
          <div className="profile-info">
            <strong>Student Account</strong>
            <span>My workspace</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
  
