import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
//Importing the Link's component for navegation (using this component for efficient client-side navigation)
import { Link, useLocation } from 'react-router-dom';
import { images } from '../../constants';

// Importing the CSS file for Footer styles
import './Footer.css';

/**
 * Footer component of the application.
 * Includes navigation links, social media icons,
 * the logo, and copyright information.
 */

const Footer = () => {
  const {t} = useTranslation();

  const location = useLocation(); 

  return (
  <footer  className="app__footer">
    <div className="app__footer-top">
      {/*Left section with navegation of the footer*/}
      <div className="app__footer-left">
          <nav className="app__footer-nav">
              <Link to="/menu-and-takeaway" className={`p__opensans navbar-link${location.pathname === '/menu-and-takeaway' ? ' active' : ''}`}>{t('menu')}</Link>

              <div className="footer-dropup">
                <Link to="/group-menu" className={`p__opensans navbar-link${location.pathname === '/group-menu' ? ' active' : ''}`}>{t('groupMenu')}</Link>
                <div className="footer-dropup-content">
                  <Link to="/group-menu-one" className={`p__opensans navbar-link${location.pathname === '/group-menu-one' ? ' active' : ''}`}>{t('groupMenu1')}</Link>
                  <Link to="/group-menu-two" className={`p__opensans navbar-link${location.pathname === '/group-menu-two' ? ' active' : ''}`}>{t('groupMenu2')}</Link>
                </div>
              </div>
              <Link to="/specialities" className={`p__opensans navbar-link${location.pathname === '/specialities' ? ' active' : ''}`}>{t('specialities')}</Link>
              <Link to="/events" className={`p__opensans navbar-link${location.pathname === '/events' ? ' active' : ''}`}>{t('events')}</Link>
              <Link to="/reservations" className={`p__opensans navbar-link${location.pathname === '/reservations' ? ' active' : ''}`}>{t('reservations')}</Link>
          </nav>
      </div>

      {/*Right section with logo and social media icons*/}
      <div className="app__footer-right">
        <Link href="/"><img src={images.logo} alt="footer__logo" className="footer-logo"/></Link>
        <div className="footer__social-icons">
          <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label='Facebook'>
            <FiFacebook />
          </a>  
          <a href="https://www.twitter.com" target="_blank" rel="noopener noreferrer" aria-label='Twitter'>
            <FiTwitter />
          </a>  
          <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label='Instagram'>
            <FiInstagram />
          </a>  
        </div>
      </div>
    </div>

    <hr className="footer-divider" />

    {/*Inferior section of the footer with copyright information and policies*/}
    <div className="footer__bottom">
      <p className="p__opensans copyright">{new Date().getFullYear()} {t('footerText')}</p>
      <p className="p__opensans policies">
        <Link to="/privacy-policy" className="p__opensans">{t('privacyPolicy')}</Link>,&nbsp;
        <Link to="/legal-warning" className="p__opensans">{t('legalWarn')}</Link>,&nbsp;
        <Link to="/cookies-policy" className="p__opensans">{t('cookiesPolicy')}</Link>
      </p>
    </div>
  </footer>
  );
};

export default Footer;
