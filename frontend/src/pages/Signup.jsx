import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Notification from "../components/Notification";

export default function Signup() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (user) return <Navigate to="/" replace />;

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await signup(form);
      navigate("/", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "creating account failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h1>Create account</h1>
      <p className="muted">Sign up to start managing your tasks.</p>
       <Notification message={error} onClose={() => setError("")} />
        <label>Full name
          <input value={form.name} 
          onChange={(e) => setForm({ ...form, name: e.target.value })} 
          minLength="2" required />
        </label>
        <label>Email address
          <input type="email" 
          value={form.email} 
          onChange={(e) => setForm({ ...form, 
            email: e.target.value })} 
          required />
        </label>
        <label>Password
          <input type="password" value={form.password} 
          onChange={(e) => setForm({ ...form, 
            password: e.target.value })} 
          minLength="6" required />
        </label>
        <button className="button primary full" disabled={loading}>
          {loading ? "Creating account..." : "Create account"}
        </button>
        <p className="auth-switch">Already registered? 
          <Link to="/login">Log in</Link></p>
      </form>
    </main>
  );
}