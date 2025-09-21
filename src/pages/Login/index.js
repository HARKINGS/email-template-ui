import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import { login } from "../../service/api";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await login(username, password);
      const data = response.data;

      if(data.access_token && data.refresh_token) {
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('refresh_token', data.refresh_token);
        navigate("/home");
      } 
    } catch (err) {
      setError('Đăng nhập thất bại: ' + (err.response?.data?.error_description || err.message));
    }
  };

  return (
    <div className="login-container">
      <form className="login-form">
        <h2>Đăng Nhập</h2>
        {error && <p className="error-text">{error}</p>}
        <div className="form-group">
          <label htmlFor="email">Tài khoản</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Nhập tài khoản của bạn"
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Mật khẩu</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Nhập mật khẩu"
          />
        </div>
        <button type="submit" className="login-button" onClick={handleLogin}>
          Đăng Nhập
        </button>
      </form>
    </div>
  );
};

export default Login;
