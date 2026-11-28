import React from 'react';
import '../Styles/Button.css';

function Button({ label, type = 'button', variant, onClick }) {
  const handleClick = (event) => {
    if (typeof onClick === 'function') {
      onClick(event);
    }
  };

  return (
    <button type={type} className={`mobile-button ${variant}`} onClick={handleClick}>
      {label}
    </button>
  );
}

export default Button;
