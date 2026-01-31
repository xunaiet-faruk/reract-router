import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css'
const Navbar = () => {
    return (
        <div className='nav'>
           <NavLink to={'/'}>
            Home
           </NavLink>
           <NavLink to={'/about'}>
           About
           </NavLink>
           <NavLink to={'/mobaile'}>
           Mobaile
           </NavLink>
           <NavLink to={'/laptop'}>
            Laptop
           </NavLink>
        </div>
    );
};

export default Navbar;