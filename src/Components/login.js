import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://3.111.81.165:8080/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        let errorMessage = "Wrong credentials";
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
        } catch {}
        setMessage(`❌ ${errorMessage}`);
        return;
      }

      const data = await response.json();
      localStorage.setItem("authToken", data.token);
      localStorage.setItem("userRole", data.role);

      // Navigate to home page
      navigate("/home");
    } catch (error) {
      setMessage("❌ Network error, please try again");
      console.error("Error during login:", error);
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <div className="icon">🛒</div>
        <h2>Login</h2>
        <div className="input-group">
          <label>USERNAME</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div className="input-group">
          <label>PASSWORD</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">LOGIN</button>
        {message && <p className="message">{message}</p>}
        <a href="#" className="forgot">
          Forgot password?
        </a>
      </form>
      <div className="wave"></div>
    </div>
  );
}

export default LoginPage;
