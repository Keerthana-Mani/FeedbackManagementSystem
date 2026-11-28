import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../Styles/SignIn.css';
import HeaderOne from '../components/HeaderOne';
import SignInForm from '../components/SignInForm';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignIn() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    try {
      await login({ email, password });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  return (
    <div>
      <HeaderOne />
      <SignInForm
        email={email}
        password={password}
        onEmailChange={(e) => setEmail(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onSubmit={handleSubmit}
        onSignupClick={() => navigate('/signup')}
        error={error}
      />
      <div className="sample-credentials">
        <p>Sample login: <strong>student@feedback.com</strong> / <strong>Password123</strong></p>
      </div>
      <p className='OrBtn'>---------- or ----------</p>
      <button className="GoogleBtn">Continue with Google</button>
    </div>
  );
}
