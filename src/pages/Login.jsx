import { useState } from "react";
import { supabase } from "../lib/supabase.js";
import logo from "../logo.png";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | error
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (error) {
      setStatus("error");
      setError("Giriş başarısız. E-posta veya şifre hatalı.");
    }
    // success -> App's onAuthStateChange takes over
  };

  return (
    <div className="screen-center">
      <form className="auth-card" onSubmit={submit}>
        <img src={logo} alt="studio HATCH" className="auth-logo" />
        <h1 className="auth-title">Pazarlama Paneli</h1>
        <p className="muted auth-sub">studio HATCH</p>

        <label className="field">
          <span>E-posta</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
          />
        </label>
        <label className="field">
          <span>Şifre</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete="current-password"
            required
          />
        </label>

        {error && <p className="form-err">{error}</p>}

        <button className="btn btn-primary" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Giriş yapılıyor…" : "Giriş yap"}
        </button>
      </form>
    </div>
  );
}
