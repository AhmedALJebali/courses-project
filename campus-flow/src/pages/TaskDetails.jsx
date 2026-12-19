import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import ConfirmModal from "../components/ConfirmModal";
import { formatDate, priorities, statuses } from "../utils";
import TaskForm from "../components/TaskForm";
export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, courses, updateTask, deleteTask, notify } = useData();
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);

  const task = tasks.find((t) => String(t.id) === id);

  if (!task) {
    return (
      <div>
        <h2>Task not found</h2>
        <Link to="/tasks">Back to tasks</Link>
      </div>
    );
  }

  const course = courses.find((c) => c.id === task.courseId);

  async function changeStatus(e) {
    try {
      await updateTask(task.id, { status: e.target.value });
    } catch {
      notify("Couldn't update the status", "error");
    }
  }

  return (
    <div>
      <Link to="/tasks">← Tasks</Link>
      <div className="page-header">
        <h2>{task.title}</h2>
        <div className="actions">
          <button onClick={() => setShowEdit(true)}>Edit</button>
          <button className="danger" onClick={() => setShowDelete(true)}>Delete</button>
        </div>
      </div>

      <div className="box">
        <p>{task.description || "No description."}</p>
        <p><b>Course:</b> {course ? <Link to={`/courses/${course.id}`}>{course.name}</Link> : "-"}</p>
        <p><b>Due date:</b> {formatDate(task.dueDate)}</p>
        <p><b>Priority:</b> <span className={`badge ${task.priority}`}>{priorities[task.priority]}</span></p>
        <p>
          <b>Status:</b>{" "}
          <select value={task.status} onChange={changeStatus}>
            {Object.entries(statuses).map(([value, label]) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </p>
        <p className="muted">Last updated {formatDate(task.updatedAt)}</p>
      </div>
      {showEdit && <TaskForm task={task} onClose={() => setShowEdit(false)} />}
      {showDelete && (
        <ConfirmModal
          text={`Delete "${task.title}"?`}
          onConfirm={async () => {
            await deleteTask(task.id);
            navigate("/tasks");
          }}
          onClose={() => setShowDelete(false)}
        />
      )}
    </div>
  );
}
