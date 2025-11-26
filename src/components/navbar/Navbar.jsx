import React, { useState } from 'react';
import './Navbar.scss';
import { CiMenuBurger } from "react-icons/ci";

function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMobileMenu = () => setOpen(false);

  return (
    <div className="navbar">
      <div className="laptop">
        <h2 className="logo">CasaVista</h2>

        <div className="navigation">
          <ul className={`links ${open ? 'open' : ''}`}>
            <li className="link" onClick={closeMobileMenu}>Residenze</li>
            <li className="link" onClick={closeMobileMenu}>Valori</li>
            <li className="link" onClick={closeMobileMenu}>Contatti</li>
            <li className="link" onClick={closeMobileMenu}>Inizia</li>
            <li className="link" onClick={closeMobileMenu}>Affitta</li>
          </ul>

          <CiMenuBurger className="menu-icon" onClick={() => setOpen(!open)} />
        </div>
      </div>
    </div>
  );
}

export default Navbar;
