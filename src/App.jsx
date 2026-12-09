
import { useEffect, useState } from "react";
import {
  Brain,
  BookOpen,
  ClipboardList,
  CalendarDays,
  Users,
  LifeBuoy,
  Settings,
  LayoutGrid,
} from "lucide-react";

import AppLayout from "./components/AppLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import SectionPage from "./pages/SectionPage.jsx";

const sections = {
  study: {
    title: "AI Study Assistant",
    description: "Understand difficult topics and learn with guided study support.",
    icon: Brain,
    features: [
      "Ask academic questions",
      "Get difficult topics explained",
      "Summarize lecture documents",
      "Generate study guides",
      "Create flashcards and practice questions",
      "Upload PDF and PowerPoint materials",
    ],
  },
  notes: {
    title: "Notes Library",
    description: "Discover and organize learning materials for your courses.",
    icon: BookOpen,
    features: [
      "Browse notes by university and department",
      "Search for course materials",
      "Preview and download study resources",
      "Save useful notes to your library",
      "Share learning materials",
    ],
  },
  exams: {
    title: "Examination Centre",
    description: "Prepare for examinations with structured practice.",
    icon: ClipboardList,
    features: [
      "Access past examination questions",
      "Take timed mock examinations",
      "Get answers and explanations",
      "Practice with flashcards",
      "Track performance and weak topics",
    ],
  },
  productivity: {
    title: "Productivity Centre",
    description: "Organize your academic life and stay on top of deadlines.",
    icon: CalendarDays,
    features: [
      "Manage assignments and tasks",
      "Plan your study sessions",
      "Track examination dates",
      "Organize your academic calendar",
      "Set study goals and reminders",
    ],
  },
  community: {
    title: "Student Community",
    description: "Connect with students and learn together.",
    icon: Users,
    features: [
      "Join course discussions",
      "Ask and answer academic questions",
      "Connect with department communities",
      "Share useful learning resources",
      "Participate in study groups",
    ],
  },
  help: {
    title: "Help & Support",
    description: "Find assistance when you need help using ClassNest.",
    icon: LifeBuoy,
    features: [
      "Get help using ClassNest",
      "Find answers to common questions",
      "Report a problem",
    ],
  },
  settings: {
    title: "Settings",
    description: "Manage your ClassNest workspace preferences.",
    icon: Settings,
    features: [
      "Manage your student profile",
      "Update academic information",
      "Manage account preferences",
      "Review notification settings",
    ],
  },
  more: {
    title: "More Options",
    description: "Explore additional areas of your ClassNest workspace.",
    icon: LayoutGrid,
    features: [
      "Student Community",
      "Help & Support",
      "Account Settings",
    ],
  },
};

function App() {
  const [currentSection, setCurrentSection] = useState(
    window.location.hash.replace("#", "") || "dashboard"
  );

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentSection(
        window.location.hash.replace("#", "") || "dashboard"
      );
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const section = sections[currentSection];

  return (
    <AppLayout>
      {currentSection === "dashboard" || !section ? (
        <Dashboard />
      ) : (
        <SectionPage {...section} />
      )}
    </AppLayout>
  );
}

export default App;
