import React, { useState } from 'react';
//importar os icons para o menu hamburguer e o menu de restaurante
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
//importar as imagens
import images from '../../constants/images';
//importar o css para a navbar
import './Navbar.css';

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);
  return (
    <nav className="app__navbar p__opensans">
      <div class="app__navbar-section left">
        <a href="/src/pages/menutakeaway.jsx" className="navbar-link">Menu</a>
        <div className="navbar-dropdown">
          <a href="/src/pages/groupmenu.jsx" className='navbar-link'>Group Menu</a>

          <div className="navbar-dropdown-content">
            <a href="/src/pages/groupmenu1.jsx" className='navbar-link'>Group Menu 1</a>
            <a href="/src/pages/groupmenu2.jsx"className='navbar-link'>Group Menu 2</a>
          </div>
        </div>

        
        
        <a href="/src/pages/specialities.jsx" className="navbar-link">Specialities</a>
      </div>
      <div className="app__navbar-logo-center">
        <div className="logo-with-lines">
          <span className="line left-line"></span>
          <a href="/"><img src={images.logo} alt="logo" className="navbar-center-logo" /></a>
          <span className="line right-line"></span>
        </div>
      </div>

       
      <div className="app__navbar-section right">
        <a href="/src/pages/events.jsx" className='navbar-link'>Events</a>
        <a href="/src/pages/reservations.jsx" className='navbar-link'>Reservations</a>
        <div className='navbar-languages'>
          <a href="/" className='navbar-link'>EN</a>
          <a href="/" className='navbar-link'>PT</a>
        </div>
      </div>
  
      {/*app__navbar-smallscreen navbar for small devices*/}
      <div class="app__navbar-smallscreen">
        <GiHamburgerMenu
          color="#fff"
          fontSize={27}
          onClick={() => setToggleMenu(true)}
        />

        {toggleMenu && (
          <div className="app__navbar-smallscreen_overlay flex__center slide-bottom">
            <MdOutlineRestaurantMenu
              fontSize={27}
              className="overlay__close"
              onClick={() => setToggleMenu(false)}
            />
            <ul className="app__navbar-smallscreen_links">
              <li className="p__opensans">
                <a href="/src/pages/menutakeaway.jsx">Menu & Takeaway</a>
              </li>
              <li className="p__opensans">
                <a href="/src/pages/specialities.jsx">Specialities</a>
              </li>
              <li className="p__opensans">
                <a href="/src/pages/groupmenu.jsx">Group Menu</a>
              </li>
              <li className="p__opensans">
                <a href="/src/pages/reservations.jsx">Reservations</a>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};
export default Navbar;
