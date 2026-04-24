import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Later replace with API call
    if (user.email && user.password) {
      navigate("/home");
    } else {
      alert("Enter valid details");
    }
  };

  return (
    <div className="login-container">
      <h1>SocialApp</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />
        <button type="submit">Login</button>
        <p onClick={() => navigate("/register")}>
          Don't have an account? Register
        </p>
      </form>
    </div>
  );
};

export default Login;