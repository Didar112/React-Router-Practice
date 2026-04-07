import React from 'react';
import { NavLink } from 'react-router';
import './navbar.css'

const Navbar = () => {
    return (
        <nav>
            <NavLink to='../Laptops'>Laptop</NavLink>
            <NavLink to='../Mobiles'>Mobile</NavLink>
            <NavLink to='/'>Home</NavLink>
        </nav>
    );
};

export default Navbar;