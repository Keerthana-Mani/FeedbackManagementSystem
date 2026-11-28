import React from 'react';
import '../Styles/DateInputField.css';

export default function DateInputField({ title, value = '', onChange }) {
  return (
    <div className="date-wrapper">
      <h3>{title}</h3>
      <input
        type="date"
        className="date-input"
        value={value}
        onChange={onChange}
      />
    </div>
  );
}
