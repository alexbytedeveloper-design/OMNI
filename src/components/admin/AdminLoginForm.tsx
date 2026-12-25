"use client";
import Img from "../Img";
import { useState } from "react";

export default function AdminLoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    if (!email.trim() || !password) {
      setError("Introduce correo y contraseña.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password }),
        credentials: "same-origin",
        cache: "no-store",
      });
      if (response.ok) {
        const params = new URLSearchParams(window.location.search);
        let next = params.get("next") || "/admin";
        if (!next.startsWith("/admin") || next.startsWith("//") || next.includes("\\")) next = "/admin";
        window.location.assign(next);
        return;
      }
      if (response.status === 429) setError("Demasiados intentos. Espera unos minutos e inténtalo de nuevo.");
      else if (response.status === 503) setError("El acceso administrativo no está configurado en este entorno.");
      else setError("Correo o contraseña incorrectos.");
    } catch {
      setError("No se pudo conectar con el servidor. Inténtalo de nuevo.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <main className="admin-login-shell">
      <div className="card card--static admin-login-card">
        <Img
          className="admin-login-logo"
          src="/brand/omni-logo-horizontal-on-light.svg"
          alt="OMNI"
          width={1053}
          height={348}
          loading="eager"
          decoding="async"
        />
        <h1 className="admin-login-title">Acceso administrativo</h1>
        <p className="admin-login-text">
          Área reservada para el equipo de OMNI. Inicia sesión con tus credenciales de administración.
        </p>

        {error && (
          <div className="alert alert--error" role="alert">
            {error}
          </div>
        )}

        <form className="form" onSubmit={submit} aria-busy={busy}>
          <label className="form-field">
            <span>Correo</span>
            <input
              type="email"
              autoComplete="username"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@omni.cu"
            />
          </label>
          <label className="form-field">
            <span>Contraseña</span>
            <input
              type="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="••••••••"
            />
          </label>
          <button type="submit" className="btn btn--primary" disabled={busy}>
            Entrar
          </button>
        </form>

        <p className="admin-login-note">
          Sesión protegida con cookie firmada. El acceso caduca automáticamente.
        </p>
        <a className="admin-back-link" href="/">
          Volver al sitio
        </a>
      </div>
    </main>
  );
}
