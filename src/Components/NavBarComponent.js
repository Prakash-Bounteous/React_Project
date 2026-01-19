import React from 'react'
import { NavLink } from 'react-router'
import './NavBarComponent.css'
// const NavBarComponent = () => {
//   return (
//     <>
//         <nav className="navbar">
//             <ul className="nav-list">
//             <NavLink className="nav-link"  to="/" >Home</NavLink>
//             <NavLink  className="nav-link"  to="/about" >About</NavLink>
//             <NavLink  className="nav-link"  to="/services" >services</NavLink>
//             <NavLink className="nav-link"  to="/contact" >ContactUs</NavLink>
//             <NavLink   className="nav-link"  to="/login" >Login</NavLink>
//             <NavLink   className="nav-link"  to="/dashboard" >Dashboard</NavLink>
//             </ul>
//         </nav>
//     </>
//   )
// }

function NavBarComponent() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
      <div className="container-fluid">
        
        {/* Brand */}
        <NavLink className="navbar-brand fw-bold fs-4" to="/">
          MySite
        </NavLink>

        {/* Toggle Button (Mobile) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Nav Links */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto text-center">
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/about">About</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/services">Services</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/login">Login</NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/contact">
                Contact Us
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/dashboard">
                Dashboard
              </NavLink>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  );
}

export default NavBarComponent
