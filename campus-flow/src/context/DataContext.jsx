import {createContext, useContext, useEffect, useRef, useState} from "react";
import api from "../api";

const DataContext = createContext();

export function DataProvider({ children }) {
  const [courses, setCourses] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState(null);
  const timer = useRef();

  async function loadData() {
    setLoading(true);
    setError("");
    try {
      const [coursesRes, tasksRes, profileRes] = await Promise.all([
        api.get("/courses"),
        api.get("/tasks"),
        api.get("/profile"),
      ]);
      setCourses(coursesRes.data);
      setTasks(tasksRes.data);
      setProfile(profileRes.data);
    } catch {
      setError("Couldn't load data. Is the server running? (npm run server)");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  function notify(text, type = "success") {
    clearTimeout(timer.current);
    setMessage({ text, type });
    timer.current = setTimeout(() => setMessage(null), 2500);
  }

  async function addCourse(course) {
    const res = await api.post("/courses", course);
    setCourses((prev) => [...prev, res.data]);
    notify("Course added");
  }

  async function updateCourse(id, course) {
    const res = await api.put(`/courses/${id}`, course);
    setCourses((prev) => prev.map((c) => (c.id === id ? res.data : c)));
    notify("Course updated");
  }

  async function deleteCourse(id) {
    await api.delete(`/courses/${id}`);
    setCourses((prev) => prev.filter((c) => c.id !== id));
    setTasks((prev) => prev.filter((t) => t.courseId !== id));
    notify("Course deleted");
  }

  async function addTask(task) {
    const res = await api.post("/tasks", { ...task, updatedAt: new Date().toISOString() });
    setTasks((prev) => [...prev, res.data]);
    notify("Task added");
  }

  async function updateTask(id, changes) {
    const res = await api.patch(`/tasks/${id}`, { ...changes, updatedAt: new Date().toISOString() });
    setTasks((prev) => prev.map((t) => (t.id === id ? res.data : t)));
    notify("Task updated");
  }

  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t.id !== id));
    notify("Task deleted");
  }

  async function updateProfile(data) {
    const res = await api.put("/profile", data);
    setProfile(res.data);
    notify("Profile saved");
  }

  return (
    <DataContext.Provider
      value={{
        courses,
        tasks,
        profile,
        loading,
        error,
        message,
        loadData,
        notify,
        addCourse,
        updateCourse,
        deleteCourse,
        addTask,
        updateTask,
        deleteTask,
        updateProfile,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
