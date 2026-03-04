import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  // ---------- AUTH STATE ----------
  const [page, setPage] = useState("login"); // signup | login | tasks
  const [token, setToken] = useState(localStorage.getItem("token"));

  // ---------- USER INPUT ----------
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // ---------- TASK STATE ----------
  const [title, setTitle] = useState("");
  const [tasks, setTasks] = useState([]);

  // ---------- AUTO REDIRECT BASED ON TOKEN ----------
  useEffect(() => {
    if (token) {
      setPage("tasks");
    } else {
      setPage("login");
    }
  }, [token]);

  // ---------- SIGNUP ----------
  const signup = async () => {
    if (!name || !email || !password) {
      alert("All fields are required");
      return;
    }

    try {
      await axios.post("/auth/signup", {
        name,
        email,
        password
      });

      alert("Signup successful. Please login.");
      setPage("login");
    } catch (err) {
      alert("Signup failed");
    }
  };

  // ---------- LOGIN ----------
  const login = async () => {
    if (!email || !password) {
      alert("Email and password required");
      return;
    }

    try {
      const res = await axios.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
    } catch (err) {
      alert("Login failed");
    }
  };

  // ---------- FETCH TASKS ----------
  const fetchTasks = async () => {
    try {
      const res = await axios.get("/tasks", {
        headers: { Authorization: token }
      });
      setTasks(res.data);
    } catch (err) {
      alert("Failed to load tasks");
    }
  };

  // ---------- ADD TASK ----------
  const addTask = async () => {
    if (!title) return;

    try {
      await axios.post(
        "/tasks",
        { title },
        { headers: { Authorization: token } }
      );
      setTitle("");
      fetchTasks();
    } catch (err) {
      alert("Failed to add task");
    }
  };

  // ---------- LOGOUT ----------
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setTasks([]);
  };

  // ================= UI =================

  // ---------- SIGNUP PAGE ----------
  if (page === "signup") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Signup</h2>

        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
        />
        <br />

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <br />

        <button onClick={signup}>Signup</button>

        <p>
          Already have an account?{" "}
          <button onClick={() => setPage("login")}>Login</button>
        </p>
      </div>
    );
  }

  // ---------- LOGIN PAGE ----------
  if (page === "login") {
    return (
      <div style={{ padding: 20 }}>
        <h2>Login</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <br />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />
        <br />

        <button onClick={login}>Login</button>

        <p>
          New user?{" "}
          <button onClick={() => setPage("signup")}>Signup</button>
        </p>
      </div>
    );
  }

  // ---------- TASK PAGE ----------
  return (
    <div style={{ padding: 20 }}>
      <h2>Task Manager</h2>

      <input
        placeholder="Task title"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={addTask}>Add</button>
      <button onClick={fetchTasks}>Load Tasks</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>

      <br />
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default App;
