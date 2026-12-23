export default function TaskCard({ task, onEdit, onToggle, onDelete, busy }) {
  return (
    <article className={`task-card ${task.isCompleted ? "completed" : ""}`}>
      <div className="task-top">
        <label className="complete-control">
          <input
            type="checkbox"
            checked={task.isCompleted}
            onChange={() => onToggle(task)}
            disabled={busy}
            aria-label={`Mark ${task.title} as ${task.isCompleted ? "incomplete" : "complete"}`}
          />
          <span>{task.isCompleted ? "Completed" : "Pending"}</span>
        </label>
        <span className="due-date">
          Due: {new Date(task.dueDate).toLocaleDateString()}
        </span>
      </div>
      <h3>{task.title}</h3>
      <p>{task.description || "No description provided."}</p>
      <div className="task-actions">
        <button className="button secondary" onClick={() => onEdit(task)} disabled={busy}>
          Edit
        </button>
        <button className="button danger" onClick={() => onDelete(task)} disabled={busy}>
          Delete
        </button>
      </div>
    </article>
  );
}