import React, { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import "./styles.css";

function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('auth'); // 'auth', 'dashboard', 'profile'

  useEffect(() => {
    const getSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      if (session?.user) setView('dashboard');
    };
    getSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null);
        if (session?.user) setView('dashboard');
        else setView('auth');
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  return (
    <div className="app-container">
      {user ? (
        view === 'dashboard' ? (
          <Dashboard setView={setView} />
        ) : (
          <Profile setView={setView} />
        )
      ) : (
        <div className="auth-container">
          <Login />
          <Signup />
        </div>
      )}
    </div>
  );
}

export default App;
