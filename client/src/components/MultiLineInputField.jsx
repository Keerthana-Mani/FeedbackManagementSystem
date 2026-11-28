import React from 'react';
import '../Styles/MultiLineInputField.css';

export default function MultiLineInputField({ placeholder, title, value = '', onChange }) {
  return (
    <div>
      <h3>{title}</h3>
      <textarea
        className="multi-line-input"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
