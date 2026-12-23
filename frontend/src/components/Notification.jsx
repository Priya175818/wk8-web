export default function Notification({ message, type = "error", onClose }) {
  if (!message) return null;

  return (
    <div className={`notification ${type}`} role="status">
      <span>{message}</span>
      <button onClick={onClose} aria-label="Close notification">×</button>
    </div>
  );
}