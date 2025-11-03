"use client";

import { useState } from "react";
import { supabase } from "../supabaseClient";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    setMessage(error ? error.message : "Succesvol ingelogd!");
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);

    const { error } = await supabase.auth.signUp({ email, password });

    setMessage(
      error ? error.message : "Account aangemaakt! Controleer je e-mail."
    );
  };

  return (
    <main style={{ padding: "50px", maxWidth: 420, margin: "0 auto" }}>
      <h1>Inloggen</h1>

      <form onSubmit={handleLogin} style={{ display: "grid", gap: 12 }}>
        <input
          type="email"
          placeholder="E-mailadres"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Wachtwoord"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">Inloggen</button>
        <button type="button" onClick={handleSignup}>
          Account aanmaken
        </button>
      </form>

      {message && (
        <p style={{ marginTop: 16, color: message.includes("Succes") ? "green" : "crimson" }}>
          {message}
        </p>
      )}
    </main>
  );
}
