import React from 'react';
import { NavLink } from 'react-router-dom';
import './Header.css';

const Header = ({ currentDay }) => {
    return (
        <header className="header">
            <div className="logo">Dayo's Journey</div>
            <nav>
                <ul className="nav-links">
                    <li><NavLink to="/" exact activeClassName="active" className="nav-link">Home</NavLink></li>
                    <li><NavLink to="/journey" activeClassName="active" className="nav-link">Journey</NavLink></li>
                    <li><NavLink to="/services" activeClassName="active" className="nav-link">Services</NavLink></li>
                    <li><NavLink to="/about" activeClassName="active" className="nav-link">About</NavLink></li>
                </ul>
            </nav>
            <div className="progress-indicator">Day <span>{currentDay}</span>/100</div>
        </header>
    );
};

export default Header;