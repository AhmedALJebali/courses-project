import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import ConfirmModal from "../components/ConfirmModal";
import { priorities, statuses } from "../utils";
import TaskTable from "../components/TaskTable";
import TaskForm from "../components/TaskForm";
const priorityOrder = { high: 0, medium: 1, low: 2 };
export default function Tasks() {
  const { tasks, courses, deleteTask } = useData();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState(searchParams.get("status") || "");
  const [priority, setPriority] = useState("");
  const [course, setCourse] = useState("");
  const [sortBy, setSortBy] = useState("dueDate");
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  function clearFilters() {
    setSearch("");
    setStatus("");
    setPriority("");
    setCourse("");
  }
  const filtered = tasks
  .filter((t) => t.title.toLowerCase().includes(search.toLowerCase()))
  .filter((t) => !status || t.status === status)
  .filter((t) => !priority || t.priority === priority)
  .filter((t) => !course || String(t.courseId) === course)
  .sort((a, b) =>
    sortBy === "priority"
      ? priorityOrder[a.priority] - priorityOrder[b.priority]
      : a.dueDate.localeCompare(b.dueDate)
  );

  return (
    <div>
      <div className="page-header">
        <h2>Tasks</h2>
        <button className="primary" onClick={() => setEditing({})}>+ Add task</button>
      </div>

      <div className="filters">
        <input placeholder="Search by title..." value={search} onChange={(e) => setSearch(e.target.value)} />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All statuses</option>
          {Object.entries(statuses).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option value="">All priorities</option>
          {Object.entries(priorities).map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <select value={course} onChange={(e) => setCourse(e.target.value)}>
          <option value="">All courses</option>
          {courses.map((c) => (
            <option key={c.id} value={c.id}>{c.code}</option>
          ))}
        </select>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="dueDate">Sort by due date</option>
          <option value="priority">Sort by priority</option>
        </select>
        <button onClick={clearFilters}>Clear</button>
      </div>
      <TaskTable tasks={filtered} onEdit={setEditing} onDelete={setDeleting} />
      {editing && <TaskForm task={editing.id ? editing : null} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          text={`Delete "${deleting.title}"?`}
          onConfirm={async () => {
            await deleteTask(deleting.id);
            setDeleting(null);
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
