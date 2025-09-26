import React from 'react';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import './UserHeader.css';

function UserHeader({ user, onLogout }) {
  const handleLogout = async () => {
    try {
      await signOut(auth);
      onLogout();
    } catch (error) {
      console.error('Error al cerrar sesión:', error);
    }
  };

  return (
    <div className="user-header">
      <div className="user-info">
        <span>Bienvenido, {user.email}</span>
        <button onClick={handleLogout} className="logout-button">
          Cerrar Sesión
        </button>
      </div>
    </div>
  );
}

export default UserHeader;