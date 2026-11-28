import React from 'react';
import KEC_Logo from '../assets/KEC_Logo.jpeg';
import '../Styles/HeaderTwo.css';

export default function HeaderTwo({ user, onLogout }) {
  const username = user?.name || 'User';

  return (
    <header className="header-two">
      <div className="header-left">
        <img src={KEC_Logo} alt="KEC Logo" />
        <div>
          <p className="header-label">Welcome Back</p>
          <p className="header-user">{username}</p>
        </div>
      </div>
      <button className="logout-button" onClick={onLogout}>
        Logout
      </button>
    </header>
  );
}

//  <HeaderTwo />
