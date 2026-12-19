import { useEffect, useRef, useState } from "react";
import Modal from "./Modal";
import { useData } from "../context/DataContext";

export default function CourseForm({ course, onClose }) {
  const { addCourse, updateCourse } = useData();
  const [form, setForm] = useState({
    name: course?.name || "",
    code: course?.code || "",
    instructor: course?.instructor || "",
    description: course?.description || "",
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const nameRef = useRef();

  useEffect(() => {
    nameRef.current.focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.code.trim() || !form.instructor.trim()) {
      setError("Name, code and instructor are required.");
      return;
    }
    setSaving(true);
    try {
      if (course) await updateCourse(course.id, form);
      else await addCourse(form);
      onClose();
    } catch {
      setError("Couldn't save the course.");
      setSaving(false);
    }
  }

  return (
    <Modal title={course ? "Edit course" : "New course"} onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <label>
          Name
          <input ref={nameRef} name="name" value={form.name} onChange={handleChange} />
        </label>
        <label>
          Code
          <input name="code" value={form.code} onChange={handleChange} />
        </label>
        <label>
          Instructor
          <input name="instructor" value={form.instructor} onChange={handleChange} />
        </label>
        <label>
          Description
          <textarea name="description" value={form.description} onChange={handleChange} />
        </label>
        {error && <p className="error">{error}</p>}
        <div className="actions">
          <button type="button" onClick={onClose}>Cancel</button>
          <button className="primary" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
        </div>
      </form>
    </Modal>
  );
}