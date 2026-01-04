import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";

function Profile({ setView }) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setEmail(user?.email || "");
    };
    getUser();
  }, []);

  const updateProfile = async () => {
    const { error } = await supabase.auth.updateUser({ email });
    if (error) setMessage(error.message);
    else setMessage("Profile updated successfully.");
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="dashboard">
      <h1>👤 User Profile</h1>
      <div className="card">
        <h3>Profile Information</h3>
        {message && <p className="info">{message}</p>}
        <input
          type="email"
          placeholder="📧 Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button onClick={updateProfile} style={{width: '100%', marginTop: '15px'}}>💾 Update Profile</button>
      </div>
      <button onClick={() => setView('dashboard')} style={{marginTop: '20px'}}>⬅️ Back to Dashboard</button>
      <button className="logout" onClick={logout}>🚪 Logout</button>
    </div>
  );
}

export default Profile;