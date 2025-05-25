import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

import { images } from '../../constants';
import './Footer.css';

const Footer = () => (
  <div className="app__footer section__padding">
    <div className="app__footer-links">
      <div className="app__footer-links_logo">
          <a href="/"><img src={images.casulo} alt="footer__logo" /></a>
          <nav className="app__navbar p__opensans">
              <a href="/src/pages/menutakeaway.jsx" className="navbar-link">Menu & Takeaway</a>
              <a href="/src/pages/specialities.jsx" className="navbar-link">Specialities</a>
              <a href="/src/pages/groupmenu.jsx" className='navbar-link'>Group Menu</a>
              <a href="/src/pages/reservations.jsx" className='navbar-link'>Reservations</a>
          </nav>
          <div className="app__footer-links_icons">
            <FiFacebook />
            <FiTwitter />
            <FiInstagram />
          </div>
      </div>
    </div>
      <div className='footer__copyright'>
        <p className='p__opensans'>2021 Geícht. All Rights reserved. </p>
        <p className="p__opensans"><a href="">Política de privacidade</a>, <a href="">Aviso Legal</a>, <a href="">Política de Cookies</a></p>
      </div>
  </div>
);

export default Footer;
