import { Sparkles } from "lucide-react";

function SectionPage({ title, description, icon: Icon, features = [] }) {
  return (
    <div className="dashboard">
      <section className="dashboard-welcome">
        <div>
          <p className="dashboard-date">CLASSNEST WORKSPACE</p>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>

        <div className="stat-icon blue">
          <Icon size={24} />
        </div>
      </section>

      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>What you'll be able to do</h2>
            <p>Tools and capabilities planned for this section.</p>
          </div>
        </div>

        <div className="tasks-list">
          {features.map((feature) => (
            <article className="task-item" key={feature}>
              <div className="stat-icon blue">
                <Sparkles size={18} />
              </div>

              <div className="task-details">
                <h3>{feature}</h3>
                <p>Planned feature</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default SectionPage;
