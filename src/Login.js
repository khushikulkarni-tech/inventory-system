import React, { useState } from "react";
import { supabase } from "./supabaseClient";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [resetMessage, setResetMessage] = useState("");

  const handleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) {
        setError("❌ Invalid email or password. Please check your credentials or reset your password.");
      }
    } catch (err) {
      setError("Network error. Please check your connection and try again.");
    }
  };

  const handleForgotPassword = async () => {
    if (!email) {
      setError("Please enter your email address first.");
      return;
    }
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: window.location.origin + '/reset-password',
      });
      if (error) {
        setError(error.message);
      } else {
        setResetMessage("Password reset email sent! Check your inbox.");
        setError("");
      }
    } catch (err) {
      setError("Failed to send reset email. Please try again.");
    }
  };

  return (
    <div className="card">
      <h2>🔐 Login</h2>
      {error && <p className="error">{error}</p>}
      {resetMessage && <p className="info">{resetMessage}</p>}
      <input
        type="email"
        placeholder="📧 Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="🔒 Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin} style={{width: '100%'}}>🚀 Login</button>
      <button 
        onClick={handleForgotPassword} 
        style={{
          width: '100%', 
          marginTop: '10px', 
          background: 'transparent', 
          color: '#667eea', 
          border: '1px solid #667eea'
        }}
      >
        🔑 Forgot Password?
      </button>
    </div>
  );
}

export default Login;
