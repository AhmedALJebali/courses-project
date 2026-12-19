import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import { formatDate, priorities, statuses } from "../utils";

export default function TaskTable({ tasks, onEdit, onDelete }) {
  const { courses, updateTask, notify } = useData();

  async function changeStatus(task, status) {
    try {
      await updateTask(task.id, { status });
    } catch {
      notify("Couldn't update the status", "error");
    }
  }

  if (tasks.length === 0) return <p className="muted">No tasks found.</p>;

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>Title</th>
            <th>Course</th>
            <th>Due</th>
            <th>Priority</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td><Link to={`/tasks/${task.id}`}>{task.title}</Link></td>
              <td>{courses.find((c) => c.id === task.courseId)?.code}</td>
              <td>{formatDate(task.dueDate)}</td>
              <td><span className={`badge ${task.priority}`}>{priorities[task.priority]}</span></td>
              <td>
                <select value={task.status} onChange={(e) => changeStatus(task, e.target.value)}>
                  {Object.entries(statuses).map(([value, label]) => (
                    <option key={value} value={value}>{label}</option>
                  ))}
                </select>
              </td>
              <td>
                <div className="actions">
                  <button onClick={() => onEdit(task)}>Edit</button>
                  <button className="danger" onClick={() => onDelete(task)}>Delete</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
