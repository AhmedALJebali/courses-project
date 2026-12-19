import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { useData } from "../context/DataContext";
import { priorities, statuses } from "../utils";

export default function TaskForm({ task, courseId, onClose }) {
  const { courses, addTask, updateTask } = useData();
  const [form, setForm] = useState({
    title: task?.title || "",
    description: task?.description || "",
    courseId: task?.courseId || courseId || "",
    dueDate: task?.dueDate || "",
    priority: task?.priority || "medium",
    status: task?.status || "todo",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const titleRef = useRef();

  useEffect(() => {
    titleRef.current.focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.title.trim() || !form.courseId || !form.dueDate) {
      setError("Title, course and due date are required.");
      return;
    }
    setSaving(true);
    const data = { ...form, courseId: Number(form.courseId) };
    try {
      if (task) await updateTask(task.id, data);
      else await addTask(data);
      onClose();
    } catch {
      setError("Couldn't save the task.");
      setSaving(false);
    }
  }

  return (
    <Modal title={task ? "Edit task" : "New task"} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <label>
          Title
          <input ref={titleRef} name="title" value={form.title} onChange={handleChange} />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} />
        </label>
        <label>
          Course
          <select name="courseId" value={form.courseId} onChange={handleChange}>
            <option value="">Choose a course</option>
            {courses.map((c) => (
              <option key={c.id} value={c.id}>{c.code} - {c.name}</option>
            ))}
          </select>
        </label>
        <label>
          Due date
          <input type="date" name="dueDate" value={form.dueDate} onChange={handleChange} />
        </label>
        <div className="row">
          <label>
            Priority
            <select name="priority" value={form.priority} onChange={handleChange}>
              {Object.entries(priorities).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
          <label>
            Status
            <select name="status" value={form.status} onChange={handleChange}>
              {Object.entries(statuses).map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </label>
        </div>
        {error && <p className="error">{error}</p>}
        <div className="actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button className="primary" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </Modal>
  );
}
