import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useData } from "../context/DataContext";
import CourseForm from "../components/CourseForm";
import TaskForm from "../components/TaskForm";
import TaskTable from "../components/TaskTable";
import ConfirmModal from "../components/ConfirmModal";

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, tasks, deleteCourse, deleteTask } = useData();
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [taskForm, setTaskForm] = useState(null);
  const [taskToDelete, setTaskToDelete] = useState(null);

  const course = courses.find((c) => String(c.id) === id);

  if (!course) {
    return (
      <div>
        <h2>Course not found</h2>
        <Link to="/courses">Back to courses</Link>
      </div>
    );
  }

  const courseTasks = tasks.filter((t) => t.courseId === course.id);

  return (
    <div>
      <Link to="/courses">← Courses</Link>
      <div className="page-header">
        <div>
          <span className="muted">{course.code}</span>
          <h2>{course.name}</h2>
        </div>
        <div className="actions">
          <button onClick={() => setShowEdit(true)}>Edit</button>
          <button className="danger" onClick={() => setShowDelete(true)}>Delete</button>
        </div>
      </div>

      <div className="box">
        <p><b>Instructor:</b> {course.instructor}</p>
        <p>{course.description || "No description."}</p>
      </div>

      <div className="page-header">
        <h3>Tasks ({courseTasks.length})</h3>
        <button className="primary" onClick={() => setTaskForm({})}>+ Add task</button>
      </div>

      <TaskTable tasks={courseTasks} onEdit={setTaskForm} onDelete={setTaskToDelete} />

      {showEdit && <CourseForm course={course} onClose={() => setShowEdit(false)} />}
      {showDelete && (
        <ConfirmModal
          text={`Delete "${course.name}" and all its tasks?`}
          onConfirm={async () => {
            await deleteCourse(course.id);
            navigate("/courses");
          }}
          onClose={() => setShowDelete(false)}
        />
      )}
      {taskForm && (
        <TaskForm task={taskForm.id ? taskForm : null} courseId={course.id} onClose={() => setTaskForm(null)} />
      )}
      {taskToDelete && (
        <ConfirmModal
          text={`Delete "${taskToDelete.title}"?`}
          onConfirm={async () => {
            await deleteTask(taskToDelete.id);
            setTaskToDelete(null);
          }}
          onClose={() => setTaskToDelete(null)}
        />
      )}
    </div>
  );
}
