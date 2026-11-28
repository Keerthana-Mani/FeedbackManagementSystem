import React from 'react';
import MailInputField from './MailInputField';
import PasswordInputField from './PasswordInputField';
import '../Styles/SignInForm.css';
import Button from './Button';

export default function SignInForm({ email, password, onEmailChange, onPasswordChange, onSubmit, onSignupClick, error }) {
  return (
    <form className="Form-container" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
      <h3 className="Form-title">Sign in to your account</h3>
      {error && <div className="form-error">{error}</div>}
      <MailInputField type="text" placeholder="sample@kongu.edu" title="Enter Email" value={email} onChange={onEmailChange} />
      <PasswordInputField type="password" placeholder="Password" title="Enter Password" value={password} onChange={onPasswordChange} />
      <h5>Recover Password</h5>
      <Button label="Submit" type="submit" variant="secondary" />
      <p>
        Don’t have an account? <span onClick={onSignupClick}>Register</span>
      </p>
    </form>
  );
}
