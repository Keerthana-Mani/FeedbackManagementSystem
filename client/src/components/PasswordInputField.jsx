import React from 'react';
import '../Styles/PasswordInputField.css';

export default function PasswordInputField({ type = 'password', placeholder, title, value = '', onChange }) {
  return (
    <div className="password-wrapper">
      <h3>{title}</h3>
      <input
        type={type}
        className="password-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
