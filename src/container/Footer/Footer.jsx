import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';

import { images } from '../../constants';
import './Footer.css';

const Footer = () => (
  <footer  className="app__footer section__padding">
    <div className="app__footer-top">
      <div className="app__footer-left">
          <a href="/"><img src={images.casulo} alt="footer__logo" className="footer-logo"/></a>
          <nav className="app__navbar p__opensans">
              <a href="/src/pages/menutakeaway.jsx" className="navbar-link">Menu & Takeaway</a>
              <a href="/src/pages/specialities.jsx" className="navbar-link">Specialities</a>
              <a href="/src/pages/groupmenu.jsx" className='navbar-link'>Group Menu</a>
              <a href="/src/pages/reservations.jsx" className='navbar-link'>Reservations</a>
          </nav>
      </div>
          <div className="app__footer-right">
            <FiFacebook />
            <FiTwitter />
            <FiInstagram />
          </div>
      </div>
      <hr className="footer-divider" />
       <div className="footer__bottom">
      <p className="p__opensans copyright">2021 Geícht. All Rights reserved.</p>
      <p className="p__opensans policies">
        <a href="/src/pages/privacypolicy.jsx">Política de privacidade</a>,&nbsp;
        <a href="/aviso-legal">Aviso Legal</a>,&nbsp;
        <a href="/cookies">Política de Cookies</a>
      </p>
    </div>
  </footer>
);

export default Footer;
