import { useEffect, useState } from "react";

const emptyForm = { title: "", description: "", dueDate: "" };

export default function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  // Fill the form when the user chooses to edit a task.
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title,
        description: editingTask.description || "",
        dueDate: new Date(editingTask.dueDate).toISOString().slice(0, 10)
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTask]);

  const handleChange = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    try {
      await onSubmit(form);
      setForm(emptyForm);
    } catch {
      // Keep the entered values so the user can correct or retry.
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <h2>{editingTask ? "Edit task" : "Add a task"}</h2>
      <label>
        Task title
        <input name="title" value={form.title} onChange={handleChange}
          placeholder="Enter task title" maxLength="100" required />
      </label>
      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange}
          placeholder="Write a short description" maxLength="500" rows="3" />
      </label>
      <label>
        Due date
        <input type="date" name="dueDate" value={form.dueDate}
          onChange={handleChange} required />
      </label>
      <div className="form-actions">
        <button className="button primary" disabled={saving}>
          {saving ? "Saving..." : editingTask ? "Save changes" : "Add task"}
        </button>
        {editingTask && (
          <button type="button" className="button secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}