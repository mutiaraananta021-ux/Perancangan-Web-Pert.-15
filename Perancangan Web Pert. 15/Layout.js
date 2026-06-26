import React from 'react';
import { NavLink } from 'react-router-dom'; // Pastikan NavLink sudah di-import

function LayoutNavbar() {
  return (
    <ul className='navbar-nav mr-auto'>
      <li className='nav-item'>
        <NavLink to="/" className='nav-link'>Home</NavLink>
      </li>
      <li className='nav-item'>
        <NavLink to="/about" className='nav-link'>About</NavLink>
      </li>
    </ul>
  );
}

export default LayoutNavbar;