import React, { useState, useEffect } from "react";
import { Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";
import Signup from "./components/Signup";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";

export default function App() {

  // Load from localStorage on first load
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const nav = useNavigate();

  // Whenever token or user changes → save to localStorage
  useEffect(() => {
    if (token) localStorage.setItem('token', token);
    else localStorage.removeItem('token');

    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');

  }, [token, user]);

  // Logout
  function handleLogout() {
    setToken(null);
    setUser(null);
    nav("/login");
  }

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-light bg-secondary mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">TODO</Link>
          <div>
            {!token ? (
              <>
                <Link className="btn btn-primary me-2" to="/login">Login</Link>
                <Link className="btn btn-primary" to="/signup">Sign up</Link>
              </>
            ) : (
              <button className="btn btn-danger" onClick={handleLogout}>Logout</button>
            )}
          </div>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route
            path="/"
            element={
              token ? (
                <Dashboard token={token} user={user} setToken={setToken} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />

          <Route
            path="/signup"
            element={<Signup setToken={setToken} setUser={setUser} />}
          />

          <Route
            path="/login"
            element={<Login setToken={setToken} setUser={setUser} />}
          />
        </Routes>
      </div>
    </div>
  );
}
