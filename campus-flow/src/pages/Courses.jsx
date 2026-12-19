import { useState } from "react";
import { Link } from "react-router-dom";
import { useData } from "../context/DataContext";
import ConfirmModal from "../components/ConfirmModal";
import CourseForm from "../components/CourseForm";
export default function Courses() {
  const { courses, tasks, deleteCourse } = useData();
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  return (
    <div>
      <div className="page-header">
        <h2>Courses</h2>
        <button className="primary" onClick={() => setEditing({})}>+ Add course</button>
      </div>

      {courses.length === 0 && <p className="muted">No courses yet.</p>}

      <div className="cards">
        {courses.map((course) => (
          <div className="card" key={course.id}>
            <span className="muted">{course.code}</span>
            <Link to={`/courses/${course.id}`}><h3>{course.name}</h3></Link>
            <p>{course.instructor}</p>
            <p className="muted">{tasks.filter((t) => t.courseId === course.id).length} tasks</p>
            <div className="actions">
              <button onClick={() => setEditing(course)}>Edit</button>
              <button className="danger" onClick={() => setDeleting(course)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
      {editing && <CourseForm course={editing.id ? editing : null} onClose={() => setEditing(null)} />}
      {deleting && (
        <ConfirmModal
          text={`Delete "${deleting.name}" and all its tasks?`}
          onConfirm={async () => {
            await deleteCourse(deleting.id);
            setDeleting(null);
          }}
          onClose={() => setDeleting(null)}
        />
      )}
    </div>
  );
}