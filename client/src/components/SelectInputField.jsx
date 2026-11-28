import React from 'react';
import '../Styles/SelectInputField.css';

export default function SelectInputField({ title, items = [], value = '', onChange }) {
  const options = items.length ? items : ["Option 1", "Option 2"];

  return (
    <div className="select-wrapper">
      <h3>{title}</h3>
      <select className="select-input" value={value} onChange={onChange}>
        <option value="" disabled hidden>
          Select
        </option>
        {options.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}
