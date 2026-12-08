
import {
  LayoutDashboard,
  BookOpen,
  Library,
  ClipboardList,
  Menu
} from "lucide-react";

const mobileLinks = [
  { label: "Home", icon: LayoutDashboard, href: "#dashboard" },
  { label: "Study", icon: BookOpen, href: "#study" },
  { label: "Notes", icon: Library, href: "#notes" },
  { label: "Exams", icon: ClipboardList, href: "#exams" },
  { label: "More", icon: Menu, href: "#more" }
];

function MobileNav() {
  return (
    <nav className="mobile-nav" aria-label="Mobile navigation">
      {mobileLinks.map((link) => {
        const Icon = link.icon;

        return (
          <a
            key={link.label}
            href={link.href}
            className={`mobile-nav-item ${
              link.label === "Home" ? "active" : ""
            }`}
          >
            <Icon size={21} strokeWidth={1.8} />
            <span>{link.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export default MobileNav;
          
