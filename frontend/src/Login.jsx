import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  const [isAlreadyLoggedIn, setIsAlreadyLoggedIn] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('activeUser')) setIsAlreadyLoggedIn(true);
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    try {
      await axios.post('http://localhost:8080/api/auth/login', { username, password });
      
      localStorage.setItem('activeUser', username);
      setMessageType('success');
      setMessage("Login successful! Redirecting...");
      
      setTimeout(() => { navigate('/'); window.location.reload(); }, 1500);
    } catch (error) {
      setMessageType('error');
      if (error.response?.status === 401) {
          setMessage("Invalid username or password!");
      } else {
          setMessage("Connection error. Is the server running?");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('activeUser');
    window.location.reload();
  };

  if (isAlreadyLoggedIn) {
    return (
      <div className="auth-container">
        <h2>👤 Welcome back!</h2>
        <div className="message message-success">
            Logged in as <strong>{localStorage.getItem('activeUser')}</strong>
        </div>
        <button onClick={handleLogout} className="btn-primary" style={{backgroundColor: '#dc3545', marginTop: '15px'}}>
            Logout
        </button>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h2>🔐 Login</h2>
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label htmlFor = "username">Username</label>
          <input id="username" type="text" className="form-input" 
            value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label htmlFor = "password">Password</label>
          <input id="password" type="password" className="form-input" 
            value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        
        {message && (
          <div className={`message ${messageType === 'error' ? 'message-error' : 'message-success'}`}>
            {message}
          </div>
        )}

        <button type="submit" className="btn-primary">Log In</button>
      </form>
      
      <p style={{marginTop: '20px', fontSize: '0.9rem'}}>
        Don't have an account? <span style={{color:'#007bff', cursor:'pointer'}} onClick={() => navigate('/register')}>Register here</span>
      </p>
    </div>
  );
}

export default Login;