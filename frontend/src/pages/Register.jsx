
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import * as api from '../api';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.register(formData);
      localStorage.setItem('token', data.token);
      navigate('/');
      window.location.reload();
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  return (
    <div className="mt-16 md:mt-24">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold">Create an Account</h1>
        <p className="text-zinc-400">Start tracking your new habits today.</p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-4 max-w-sm mx-auto">
        <input
          type="text" name="username" placeholder="Username" onChange={handleChange} required
          className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md focus:outline-none focus:border-white"
        />
        <input
          type="email" name="email" placeholder="Email" onChange={handleChange} required
          className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md focus:outline-none focus:border-white"
        />
        <input
          type="password" name="password" placeholder="Password" onChange={handleChange} required minLength="6"
          className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-md focus:outline-none focus:border-white"
        />
        <button type="submit" className="w-full bg-white text-black font-bold py-2 px-4 rounded-md hover:bg-zinc-200 transition-colors">
          Create Account
        </button>
        <p className="text-center text-sm text-zinc-400">
          Already have an account? <Link to="/login" className="text-white hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
};

export default Register;