
import {
  BookOpen,
  Clock3,
  Target,
  TrendingUp,
  FileText,
  Brain,
  ClipboardCheck,
  CalendarDays,
  ArrowUpRight,
  Plus,
  ChevronRight
} from "lucide-react";

const quickActions = [
  {
    title: "AI Study Assistant",
    description: "Learn difficult topics with AI",
    icon: Brain,
    color: "blue"
  },
  {
    title: "My Notes",
    description: "Access your study materials",
    icon: FileText,
    color: "purple"
  },
  {
    title: "Practice Exams",
    description: "Test your knowledge",
    icon: ClipboardCheck,
    color: "orange"
  },
  {
    title: "Study Planner",
    description: "Organise your schedule",
    icon: CalendarDays,
    color: "green"
  }
];

const tasks = [
  {
    title: "Review lecture notes",
    course: "Introduction to Biology",
    time: "Today · 2:00 PM"
  },
  {
    title: "Complete practice questions",
    course: "Mathematics",
    time: "Today · 4:30 PM"
  },
  {
    title: "Prepare assignment",
    course: "Computer Science",
    time: "Tomorrow · 10:00 AM"
  }
];

function Dashboard() {
  return (
    <div className="dashboard">
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-date">TUESDAY, DECEMBER 8</p>
          <h1>Good evening, Student 👋</h1>
          <p>
            Ready to make progress on your academic goals?
          </p>
        </div>

        <button className="primary-button">
          <Plus size={18} />
          New study session
        </button>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <div className="stat-icon blue">
            <Clock3 size={20} />
          </div>
          <p>Study time</p>
          <h2>12.5 hrs</h2>
          <span>
            <TrendingUp size={14} /> This week
          </span>
        </article>

        <article className="stat-card">
          <div className="stat-icon purple">
            <BookOpen size={20} />
          </div>
          <p>Topics studied</p>
          <h2>18</h2>
          <span>Across your courses</span>
        </article>

        <article className="stat-card">
          <div className="stat-icon green">
            <Target size={20} />
          </div>
          <p>Study goal</p>
          <h2>75%</h2>
          <span>Weekly progress</span>
        </article>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>Quick access</h2>
            <p>Your essential study tools</p>
          </div>
          <button className="text-button">
            View all <ChevronRight size={16} />
          </button>
        </div>

        <div className="quick-actions-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <button className="quick-action-card" key={action.title}>
                <div className={`action-icon ${action.color}`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3>{action.title}</h3>
                  <p>{action.description}</p>
                </div>
                <ArrowUpRight size={17} className="action-arrow" />
              </button>
            );
          })}
        </div>
      </section>

      <section className="dashboard-section tasks-section">
        <div className="section-heading">
          <div>
            <h2>Upcoming tasks</h2>
            <p>Stay on top of your academic responsibilities</p>
          </div>
          <button className="text-button">
            See all <ChevronRight size={16} />
          </button>
        </div>

        <div className="tasks-list">
          {tasks.map((task, index) => (
            <article className="task-item" key={task.title}>
              <div className="task-checkbox" />
              <div className="task-details">
                <h3>{task.title}</h3>
                <p>{task.course}</p>
              </div>
              <span className="task-time">{task.time}</span>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
      
