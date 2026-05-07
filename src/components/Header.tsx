import React, { useState } from "react";
import '../assets/css/header.css';

const Header: React.FC = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">

          
            <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
                <i className={menuOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
            </div>

            
            <nav className={`navbar ${menuOpen ? "active" : ""}`}>
                <a href="#home">Women</a>
                <a href="#product">Men</a>
                <a href="#contact">Sale</a>
                <a href="#services">Bundles</a>
            </nav>

          
            <div className="logo-name">
                <h1>nrd.apparel</h1>
            </div>

          
            <div className="navbar-icon">
                <span className="login-text">log in</span>
                <i className="fa-solid fa-circle-user"></i>
                <i className="fa-solid fa-magnifying-glass"></i>
                <i className="fa-solid fa-cart-arrow-down"></i>
            </div>

        </header>
    );
};

export default Header;