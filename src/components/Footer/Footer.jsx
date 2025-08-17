import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';


import { images } from '../../constants';
import './Footer.css';



const Footer = () => {
  const {t, i18n} = useTranslation();
  
    // Função para mudar idioma e guardar em cookie
    const changeLanguage = (lng) => {
      i18n.changeLanguage(lng);
      document.cookie = `language=${lng};path=/;max-age=31536000`; // 1 ano
    };
  
    // Ler idioma do cookie ao carregar
    React.useEffect(() => {
      const match = document.cookie.match(/language=(\w+)/);
      if (match) i18n.changeLanguage(match[1]);
    }, [i18n]);
  
    return (
  <footer  className="app__footer">
    <div className="app__footer-top">
      <div className="app__footer-left">
          <nav className="app__navbar p__opensans">
              <a href="/src/pages/menutakeaway.jsx" className="navbar-link">{t('menu')}</a>

              <div className="footer-dropup">
                <a href="/src/pages/groupmenu.jsx" className='footer-dropup-btn navbar-link'>{t('groupMenu')}</a>
                <div className="footer-dropup-content">
                  <a href="/src/pages/groupmenu1.jsx" className='navbar-link'>{t('groupMenu1')}</a>
                  <a href="/src/pages/groupmenu2.jsx" className='navbar-link'>{t('groupMenu2')}</a>
                </div>
              </div>
              <a href="/src/pages/specialities.jsx" className="navbar-link">{t('specialities')}</a>
              <a href="/src/pages/events.jsx" className="navbar-link">{t('events')}</a>
              <a href="/src/pages/reservations.jsx" className='navbar-link'>{t('reservations')}</a>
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
      <p className="p__opensans copyright">{new Date().getFullYear()} {t('footerText')}</p>
      <p className="p__opensans policies">
        <a href="/src/pages/privacypolicy.jsx">{t('privacyPolicy')}</a>,&nbsp;
        <a href="/src/pages/legalwarn.jsx">{t('legalWarn')}</a>,&nbsp;
        <a href="/src/pages/cookiespolicy.jsx">{t('cookiesPolicy')}</a>
      </p>
    </div>
  </footer>
  );
};

export default Footer;
