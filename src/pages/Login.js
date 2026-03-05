import React, { useState } from "react";
import axios from "axios";
import "../styles.css";

function Login({ setUser }) {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {

      const res = await axios.post("http://localhost:5000/login", {
        username,
        password
      });

      localStorage.setItem("username", res.data.username);
      setUser(res.data.username);

    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="container">

      <h2>Login</h2>

      <input
        type="text"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={handleLogin}>Login</button>

      {error && <p className="error">{error}</p>}

    </div>
  );
}

export default Login;