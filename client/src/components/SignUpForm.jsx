import React from 'react';
import '../Styles/SignUpForm.css';
import MailInputField from './MailInputField';
import PasswordInputField from './PasswordInputField';
import SelectInputField from './SelectInputField';
import Button from './Button';

export default function SignUpForm({ name, email, password, confirmPassword, role, onNameChange, onEmailChange, onPasswordChange, onConfirmPasswordChange, onRoleChange, onSubmit, onSigninClick, error }) {
  return (
    <div className="Form-container">
      <h3 className="Form-title">Start your journey</h3>
      <h4 className="Form-subtitle">Account Registration</h4>
      {error && <div className="form-error">{error}</div>}
      <MailInputField type="text" placeholder="John Doe" title="Enter Name" value={name} onChange={onNameChange} />
      <MailInputField type="text" placeholder="sample@kongu.edu" title="Enter Email" value={email} onChange={onEmailChange} />
      <SelectInputField
        title="Select Role"
        items={["student", "coordinator", "placement"]}
        value={role}
        onChange={onRoleChange}
      />
      <PasswordInputField type="password" placeholder="Password" title="Enter Password" value={password} onChange={onPasswordChange} />
      <PasswordInputField type="password" placeholder="Confirm Password" title="Confirm Password" value={confirmPassword} onChange={onConfirmPasswordChange} />
      <Button label="Submit" variant="primary" onClick={onSubmit} />
      <p>
        Existing user? <span onClick={onSigninClick}>Sign in</span>
      </p>
    </div>
  );
}
