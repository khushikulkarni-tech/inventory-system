import React, { useState } from "react";
import { supabase } from "./supabaseClient";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const validatePassword = (password) => {
    const regex =
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&]).{8,}$/;
    return regex.test(password);
  };

  const handleSignup = async () => {
    if (!validatePassword(password)) {
      setMsg(
        "Password must contain letters, numbers & symbols (min 8 chars)"
      );
      return;
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
      });
      if (error) {
        setMsg(error.message || "An error occurred during signup");
      } else {
        setMsg("Signup successful. Please check your email to confirm.");
      }
    } catch (err) {
      setMsg("Network error. Please check your connection and try again.");
    }
  };

  return (
    <div className="card">
      <h2>📝 Sign Up</h2>
      {msg && <p className="info">{msg}</p>}
      <input
        type="email"
        placeholder="📧 Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="🔒 Strong Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignup} style={{width: '100%'}}>🎉 Create Account</button>
    </div>
  );
}

export default Signup;
