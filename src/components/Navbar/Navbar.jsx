
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
import { IoIosArrowDown } from 'react-icons/io';
import images from '../../constants/images';

// Importing the CSS file for Navbar styles
import './Navbar.css';

/**
 * Main navigation component of the application.
 * Includes desktop navigation and a responsive hamburger menu.
 * Navigation is managed with state to control open/closed menus.
 */

const Navbar = () => {
    const [toggleMenu, setToggleMenu] = useState(false);
    const [toggleDropdown, setToggleDropdown] = useState(false);
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.cookie = `language=${lng};path=/;max-age=31536000`;
    };

    React.useEffect(() => {
        const match = document.cookie.match(/language=(\w+)/);
        if (match) i18n.changeLanguage(match[1]);
    }, [i18n]);

    return (
        <nav className="app__navbar p__opensans">
            <div className="app__navbar-section left">
                <a href="/src/pages/menutakeaway.jsx" className="navbar-link">{t('menu')}</a>
                <div className="navbar-dropdown">
                    <a href="/src/pages/groupmenu.jsx" className='navbar-link'>{t('groupMenu')}</a>
                    <div className="navbar-dropdown-content">
                        <a href="/src/pages/groupmenu1.jsx" className='navbar-link'>{t('groupMenu1')}</a>
                        <a href="/src/pages/groupmenu2.jsx"className='navbar-link'>{t('groupMenu2')}</a>
                    </div>
                </div>
                <a href="/src/pages/specialities.jsx" className="navbar-link">{t('specialities')}</a>
            </div>
            
            <div className="app__navbar-logo-center">
                <div className="logo-with-lines">
                    <span className="line left-line"></span>
                    <a href="/"><img src={images.logo} alt="logo" className="navbar-center-logo" /></a>
                    <span className="line right-line"></span>
                </div>
            </div>

            <div className="app__navbar-section right">
                <a href="/src/pages/events.jsx" className='navbar-link'>{t('events')}</a>
                <a href="/src/pages/reservations.jsx" className='navbar-link'>{t('reservations')}</a>
                <div className='navbar-languages'>
                    <button type="button" className='navbar-link' onClick={() => changeLanguage('en')}>EN</button>
                    <button type="button" className='navbar-link' onClick={() => changeLanguage('pt')}>PT</button>
                </div>
            </div>
            
            <div className="app__navbar-smallscreen">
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
                            onClick={() => {
                                setToggleMenu(false);
                                setToggleDropdown(false); // Fechar o dropdown quando o menu fecha
                            }}
                        />
                        <ul className="app__navbar-smallscreen_links">
                            <li className="p__opensans">
                                <a href="/src/pages/menutakeaway.jsx">{t('menuTakeaway')}</a>
                            </li>
                            <li className="p__opensans">
                                <a href="/src/pages/specialities.jsx">{t('specialities')}</a>
                            </li>
                            <li className="p__opensans app__navbar-smallscreen_dropdown-container">
                                {/* O link principal que navega para a página de menu de grupo */}
                                <a href="/src/pages/groupmenu.jsx" className="app__navbar-smallscreen_dropdown-link">{t('groupMenu')}</a>
                                {/* O ícone que abre o dropdown */}
                                <IoIosArrowDown
                                    onClick={() => setToggleDropdown(!toggleDropdown)}
                                    className={`app__navbar-smallscreen_dropdown-icon ${toggleDropdown ? 'open' : ''}`}
                                />
                                {/* Renderização condicional do dropdown */}
                                {toggleDropdown && (
                                    <div className="app__navbar-smallscreen_dropdown">
                                        <a href="/src/pages/groupmenu1.jsx" className="p__opensans">{t('groupMenu1')}</a>
                                        <a href="/src/pages/groupmenu2.jsx" className="p__opensans">{t('groupMenu2')}</a>
                                    </div>
                                )}
                            </li>
                            <li className="p__opensans">
                                <a href="/src/pages/reservations.jsx">{t('reservations')}</a>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};
export default Navbar;