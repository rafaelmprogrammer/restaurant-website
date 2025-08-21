import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';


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

  return (
  <footer  className="app__footer">
    <div className="app__footer-top">
      {/*Left section with navegation of the footer*/}
      <div className="app__footer-left">
          <nav className="app__footer-nav">
              <a href="/src/pages/menutakeaway.jsx" className="p__opensans navbar-link">{t('menu')}</a>

              <div className="footer-dropup">
                <a href="/src/pages/groupmenu.jsx" className='p__opensans footer-dropup-btn navbar-link'>{t('groupMenu')}</a>
                <div className="footer-dropup-content">
                  <a href="/src/pages/groupmenu1.jsx" className='p__opensans navbar-link'>{t('groupMenu1')}</a>
                  <a href="/src/pages/groupmenu2.jsx" className='p__opensans navbar-link'>{t('groupMenu2')}</a>
                </div>
              </div>
              <a href="/src/pages/specialities.jsx" className="p__opensans navbar-link">{t('specialities')}</a>
              <a href="/src/pages/events.jsx" className="p__opensans navbar-link">{t('events')}</a>
              <a href="/src/pages/reservations.jsx" className='p__opensans navbar-link'>{t('reservations')}</a>
          </nav>
      </div>

      {/*Right section with logo and social media icons*/}
      <div className="app__footer-right">
        <a href="/"><img src={images.logo} alt="footer__logo" className="footer-logo"/></a>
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
        <a href="/src/pages/privacypolicy.jsx" className="p__opensans">{t('privacyPolicy')}</a>,&nbsp;
        <a href="/src/pages/legalwarn.jsx" className="p__opensans">{t('legalWarn')}</a>,&nbsp;
        <a href="/src/pages/cookiespolicy.jsx" className="p__opensans">{t('cookiesPolicy')}</a>
      </p>
    </div>
  </footer>
  );
};

export default Footer;
