"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "../../lib/supabase/client";

export default function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    const supabase = createClient();
    const { error } = await supabase.auth.updateUser({ password });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSuccess("Password updated. You can now log in with your new password.");
    setLoading(false);
    router.push("/login");
    router.refresh();
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" style={{ maxWidth: "420px" }}>
      <h1 className="h3 mb-1">Set new password</h1>

      <div>
        <label htmlFor="password" className="form-label">New password</label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="new-password"
          className="form-control"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
      </div>

      <div>
        <label htmlFor="confirm-password" className="form-label">Confirm new password</label>
        <input
          id="confirm-password"
          name="confirm-password"
          type="password"
          autoComplete="new-password"
          className="form-control"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          required
        />
      </div>

      {error && (
        <div className="alert alert-danger py-2 mb-0" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="alert alert-success py-2 mb-0" role="status">
          {success}
        </div>
      )}

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? "Updating..." : "Update password"}
      </button>

      <p className="mb-0">
        Back to <Link href="/login">Login</Link>
      </p>
    </form>
  );
}