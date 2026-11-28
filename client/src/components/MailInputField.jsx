import React from 'react';
import '../Styles/MailInputField.css';

export default function MailInputField({ type = 'text', placeholder, title, value = '', onChange }) {
  return (
    <div>
      <h3>{title}</h3>
      <input
        type={type}
        className="mail-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
