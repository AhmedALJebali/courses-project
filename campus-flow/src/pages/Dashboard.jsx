import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { formatDate, statuses, today } from "../utils";

export default function Dashboard() {
  const { courses, tasks } = useData();

  const upcoming = tasks
    .filter((t) => t.status !== "completed" && t.dueDate >= today())
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const recent = [...tasks].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 5);

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="cards">
        <Link to="/courses" className="card">
          <span>Courses</span>
          <strong>{courses.length}</strong>
        </Link>
        <Link to="/tasks" className="card">
          <span>Tasks</span>
          <strong>{tasks.length}</strong>
        </Link>
        {Object.entries(statuses).map(([value, label]) => (
          <Link to={`/tasks?status=${value}`} className="card" key={value}>
            <span>{label}</span>
            <strong>{tasks.filter((t) => t.status === value).length}</strong>
          </Link>
        ))}
      </div>

      <div className="two-cols">
        <section className="box">
          <h3>Upcoming deadlines</h3>
          {upcoming.length === 0 && <p className="muted">Nothing due soon.</p>}
          {upcoming.map((t) => (
            <Link to={`/tasks/${t.id}`} className="list-item" key={t.id}>
              <span>{t.title}</span>
              <span className="muted">{formatDate(t.dueDate)}</span>
            </Link>
          ))}
        </section>

        <section className="box">
          <h3>Recently updated</h3>
          {recent.length === 0 && <p className="muted">No tasks yet.</p>}
          {recent.map((t) => (
            <Link to={`/tasks/${t.id}`} className="list-item" key={t.id}>
              <span>{t.title}</span>
              <span className="muted">{statuses[t.status]}</span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}