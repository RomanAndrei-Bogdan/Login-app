import { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './App.css';

function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState('');
  
  const [isAlreadyLoggedIn, setIsAlreadyLoggedIn] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('activeUser')) {
      setIsAlreadyLoggedIn(true);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('activeUser');
    setIsAlreadyLoggedIn(false);
    navigate('/login');
  };

  const validatePassword = (pass) => {
    const regex = /^(?=.*[0-9])(?=.*[!@#$%^&*()_#@!:;]).{8,}$/;
    return regex.test(pass);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');
    setMessageType('');

    if (username.includes(' ')) {
        setMessageType('error');
        setMessage("Username cannot contain spaces!");
        return;
    }

    if (!validatePassword(password)) {
        setMessageType('error');
        setMessage("Weak password! Must contain at least 8 elements, including 1 number and 1 symbol.");
        return;
    }

    try {
      await axios.post('http://localhost:8080/api/auth/register', {
        username,
        password
      });

      setMessageType('success');
      setMessage("Account created successfully! Redirecting...");

      setTimeout(() => {
        navigate('/login');
      }, 1500);

    } catch (error) {
      setMessageType('error');
      setMessage(error.response?.data || "Registration failed. Try again.");
    }
  };

  if (isAlreadyLoggedIn) {
    return (
      <div className="auth-container">
        <h2>🚫 Access Restricted</h2>
        <div className="message message-error">
          You are currently logged in. Please log out first.
        </div>
        <button onClick={handleLogout} className="btn-primary" style={{backgroundColor: '#dc3545', marginTop: '15px'}}>
          Log Out
        </button>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h2>📝 Register</h2>
      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label>Username</label>
          <input 
            type="text" 
            className="form-input" 
            value={username}
            onChange={e => setUsername(e.target.value)}
            required 
            placeholder="Choose a username"
          />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            className="form-input" 
            value={password}
            onChange={e => setPassword(e.target.value)}
            required 
            placeholder="Min 8 chars, 1 number, 1 symbol"
          />
        </div>

        {message && (
          <div className={`message ${messageType === 'error' ? 'message-error' : 'message-success'}`}>
            {message}
          </div>
        )}

        <button type="submit" className="btn-primary" style={{backgroundColor: '#28a745'}}>
          Sign Up
        </button>
      </form>

      <p style={{marginTop: '20px', fontSize: '0.9rem'}}>
        Already have an account? <span style={{color:'#007bff', cursor:'pointer'}} onClick={() => navigate('/login')}>Login here</span>
      </p>
    </div>
  );
}

export default Register;