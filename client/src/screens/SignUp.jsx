import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderOne from '../components/HeaderOne';
import SignUpForm from '../components/SignUpForm';
import { useAuth } from '../context/AuthContext.jsx';

export default function SignUp() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState('student');
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      await register({ name, email, password, role });
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed');
    }
  };

  return (
    <div>
      <HeaderOne />
      <SignUpForm
        name={name}
        email={email}
        password={password}
        confirmPassword={confirmPassword}
        role={role}
        onNameChange={(e) => setName(e.target.value)}
        onEmailChange={(e) => setEmail(e.target.value)}
        onPasswordChange={(e) => setPassword(e.target.value)}
        onConfirmPasswordChange={(e) => setConfirmPassword(e.target.value)}
        onRoleChange={(e) => setRole(e.target.value)}
        onSubmit={handleSubmit}
        onSigninClick={() => navigate('/login')}
        error={error}
      />
    </div>
  );
}
