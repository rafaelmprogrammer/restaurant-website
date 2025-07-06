import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';


import { images } from '../../constants';
import './Footer.css';

const Footer = () => (
  <footer  className="app__footer">
    <div className="app__footer-top">
      <div className="app__footer-left">
          <nav className="app__navbar p__opensans">
              <a href="/src/pages/menutakeaway.jsx" className="navbar-link">Menu</a>

              <div className="footer-dropup">
                <a href="/src/pages/groupmenu.jsx" className='footer-dropup-btn navbar-link'>Group Menu</a>
                <div className="footer-dropup-content">
                  <a href="/src/pages/groupmenu1.jsx" className='navbar-link'>Group Menu 1</a>
                  <a href="/src/pages/groupmenu2.jsx" className='navbar-link'>Group Menu 2</a>
                </div>
              </div>
              <a href="/src/pages/specialities.jsx" className="navbar-link">Specialities</a>
              <a href="/src/pages/events.jsx" className="navbar-link">Events</a>
              <a href="/src/pages/reservations.jsx" className='navbar-link'>Reservations</a>
          </nav>
      </div>
          <div className="app__footer-right">
            <a href="/"><img src={images.logo} alt="footer__logo" className="footer-logo"/></a>
            <div className="footer__social-icons">
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer">
                <FiFacebook />
              </a>  
              <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer">
                <FiTwitter />
              </a>  
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer">
                <FiInstagram />
              </a>  
            </div>
          </div>
      </div>
      <hr className="footer-divider" />
       <div className="footer__bottom">
      <p className="p__opensans copyright">{new Date().getFullYear()} Casulo Lounge. All Rights reserved.</p>
      <p className="p__opensans policies">
        <a href="/src/pages/privacypolicy.jsx">Política de privacidade</a>,&nbsp;
        <a href="/src/pages/legalwarn.jsx">Aviso Legal</a>,&nbsp;
        <a href="/src/pages/cookiespolicy.jsx">Política de Cookies</a>
      </p>
    </div>
  </footer>
);

export default Footer;
