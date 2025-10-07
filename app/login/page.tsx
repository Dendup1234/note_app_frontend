"use client";

import { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [msg, setMsg] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/api/createNewUser", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",                      // <-- important
      body: JSON.stringify({ username }),
    });

    if (res.ok) setMsg("Logged in! Cookie set.");
    else setMsg("Login failed.");
  }

  return (
    <form onSubmit={handleLogin} style={{ display: "grid", gap: 8 }}>
      <input value={username} onChange={e => setUsername(e.target.value)} placeholder="username" />
      <button type="submit">Login</button>
      <p>{msg}</p>
    </form>
  );
}
