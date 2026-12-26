import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ArrowOutwardRoundedIcon from "@mui/icons-material/ArrowOutwardRounded";
import { send } from "../../lib/api";

export default function AuthForm({ signup = false }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function updateField(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const result = await send(
      `/auth/${signup ? "signup" : "signin"}`,
      "POST",
      form,
    ).catch(() => ({}));
    setBusy(false);

    if (result.success) navigate(signup ? "/signin" : "/", { replace: true });
    else setError(result.message || "Something went wrong. Please try again.");
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      {signup && (
        <label className="form-field">
          <span>Username</span>
          <input
            autoComplete="username"
            name="username"
            value={form.username}
            onChange={updateField}
            required
            placeholder="Your player name"
          />
        </label>
      )}
      <label className="form-field">
        <span>Email address</span>
        <input
          type="email"
          autoComplete="email"
          name="email"
          value={form.email}
          onChange={updateField}
          required
          placeholder="you@example.com"
        />
      </label>
      <label className="form-field">
        <span>Password</span>
        <div className="password-wrap">
          <input
            type={showPassword ? "text" : "password"}
            autoComplete={signup ? "new-password" : "current-password"}
            name="password"
            value={form.password}
            onChange={updateField}
            required
            minLength="6"
            placeholder="Enter your password"
          />
          <button
            type="button"
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword((visible) => !visible)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>
      </label>
      {error && (
        <div className="form-error" role="alert">
          {error}
        </div>
      )}
      <button disabled={busy} className="button button-primary auth-submit">
        {busy ? (
          "Please wait…"
        ) : (
          <>
            {signup ? "Create account" : "Sign in"}
            <ArrowOutwardRoundedIcon className="inline-icon" />
          </>
        )}
      </button>
      <p className="auth-switch">
        {signup ? "Already part of the community?" : "New to GameBlog?"}{" "}
        <Link to={signup ? "/signin" : "/signup"}>
          {signup ? "Sign in" : "Create an account"}
        </Link>
      </p>
    </form>
  );
}
