import React from 'react';
import { NavLink } from 'react-router';
import './navbar.css'

const Navbar = () => {
    return (
        <nav>
            <NavLink to='/Laptops'>Laptop</NavLink>
            <NavLink to='/Mobiles'>Mobile</NavLink>
            <NavLink to='/'>Home</NavLink>
            <NavLink to='/Users'>Users</NavLink>
            <NavLink to='/User2'>Users 2</NavLink>
            <NavLink to='/Posts'>Posts</NavLink>
        </nav>
    );
};

export default Navbar;