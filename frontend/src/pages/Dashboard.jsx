  import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import Notification from "../components/Notification";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const [busyTaskId, setBusyTaskId] = useState("");

  // Load the logged-in user's saved tasks from the API.
  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.tasks);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load tasks.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  const saveTask = async (formData) => {
    setError("");
    try {
      if (editingTask) {
        const response = await api.put(`/tasks/${editingTask._id}`, formData);
        setTasks((current) => current.map((task) =>
          task._id === editingTask._id ? response.data.task : task
        ));
        setEditingTask(null);
        setSuccess("Task updated successfully.");
      } else {
        const response = await api.post("/tasks", formData);
        setTasks((current) => [response.data.task, ...current]);
        setSuccess("Task added successfully.");
      }
    } catch (err) {
      const message = err.response?.data?.message || "Could not save task.";
      setError(message);
      throw err; // Keep the form values if the API request fails.
    }
  };

  const toggleTask = async (task) => {
    setBusyTaskId(task._id);
    setError("");
    try {
      const response = await api.patch(`/tasks/${task._id}`, {
        isCompleted: !task.isCompleted
      });
      setTasks((current) => current.map((item) =>
        item._id === task._id ? response.data.task : item
      ));
    } catch (err) {
      setError(err.response?.data?.message || "Could not update task status.");
    } finally {
      setBusyTaskId("");
    }
  };

  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setBusyTaskId(task._id);
    setError("");
    try {
      await api.delete(`/tasks/${task._id}`);
      // Remove the task from the screen only after server deletion succeeds.
      setTasks((current) => current.filter((item) => item._id !== task._id));
      setSuccess("Task deleted successfully.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete task.");
    } finally {
      setBusyTaskId("");
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login", { replace: true });
    } catch {
      setError("Logout failed. Please try again.");
    }
  };

  return (
    <main className="dashboard">
      <header className="topbar">
        <div>
          <h1>My Tasks</h1>
          <p className="muted">Hello, {user?.name}. Keep track of your work.</p>
        </div>
        <button className="button secondary" onClick={handleLogout}>Log out</button>
      </header>

      <Notification message={error} onClose={() => setError("")} />
      <Notification message={success} type="success" onClose={() => setSuccess("")} />

      <section className="dashboard-content">
        <TaskForm
          onSubmit={saveTask}
          editingTask={editingTask}
          onCancel={() => setEditingTask(null)}
        />

        <section className="task-section">
          <div className="section-heading">
            <h2>Your tasks</h2>
            <span>{tasks.length} {tasks.length === 1 ? "task" : "tasks"}</span>
          </div>

          {loading ? (
            <div className="task-grid" aria-label="Loading tasks">
              {[1, 2, 3].map((item) => <div className="skeleton" key={item} />)}
            </div>
          ) : tasks.length === 0 ? (
            <p className="empty-state">No tasks yet. Add your first task using the form.</p>
          ) : (
            <div className="task-grid">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onEdit={setEditingTask}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  busy={busyTaskId === task._id}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}