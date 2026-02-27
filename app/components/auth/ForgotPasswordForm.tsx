"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

import { createClient } from "../../lib/supabase/client";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    const supabase = createClient();
    const redirectTo = `${window.location.origin}/reset-password`;
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo,
    });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setSuccess("If an account exists for this email, a reset link has been sent.");
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" style={{ maxWidth: "420px" }}>
      <h1 className="h3 mb-1">Reset password</h1>

      <div>
        <label htmlFor="email" className="form-label">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          className="form-control"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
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
        {loading ? "Sending..." : "Send reset link"}
      </button>

      <p className="mb-0">
        Back to <Link href="/login">Login</Link>
      </p>
    </form>
  );
}