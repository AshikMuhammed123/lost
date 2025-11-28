import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
export default
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/login', { email, password });
      if (response.data.success) {
        navigate('/dashboard');
      } else {
        alert('Login failed: ' + response.data.message);
      }
    } catch (error) {
      console.error('There was an error logging in!', error);
      alert('An error occurred. Please try again.');
    }   
  };
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2 className="text-center mb-4">Login</h2>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"

            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required  
          />
        </div>
        <div className="mb-3">    
          <label className="form-label">Password</label>
          <input
            type="password"

            className="form-control"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)} 
            required
          />  
        </div>
        <button type="submit" className="btn btn-primary w-100">
          Login
        </button>
      </form>
    </div>
  );
} 
