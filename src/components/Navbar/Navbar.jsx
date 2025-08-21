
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
    // State hooks to manage the visibility of the hamburger menu and dropdown menu
    const [toggleMenu, setToggleMenu] = useState(false);
    const [toggleDropdown, setToggleDropdown] = useState(false);
    
    // Translation hook from react-i18next for internationalization
    const { t, i18n } = useTranslation();

    /**
     * Changes the application language and saves it in a cookie.
     * @param {string} lng - The language code (e.g. “en”, “pt”).
     */
    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
        document.cookie = `language=${lng};path=/;max-age=31536000`;
    };

    // Effect to load the language from the cookie when the component is mounted
    React.useEffect(() => {
        const match = document.cookie.match(/language=(\w+)/);
        if (match) i18n.changeLanguage(match[1]);
    }, [i18n]);

    // Render the Navbar component
    return (
        <nav className="app__navbar">
            {/* Left section of the navbar with links to menu and specialities */}
            <div className="app__navbar-section left">
                <a href="/src/pages/menutakeaway.jsx" className="p__opensans navbar-link">{t('menu')}</a>
                <div className="navbar-dropdown">
                    <a href="/src/pages/groupmenu.jsx" className='p__opensans navbar-link'>{t('groupMenu')}</a>
                    <div className="navbar-dropdown-content">
                        <a href="/src/pages/groupmenu1.jsx" className='p__opensans navbar-link'>{t('groupMenu1')}</a>
                        <a href="/src/pages/groupmenu2.jsx"className='p__opensans navbar-link'>{t('groupMenu2')}</a>
                    </div>
                </div>
                <a href="/src/pages/specialities.jsx" className="p__opensans navbar-link">{t('specialities')}</a>
            </div>
            {/* Center section of the navbar with the logo */}
            <div className="app__navbar-logo-center">
                <div className="logo-with-lines">
                    <span className="line left-line"></span>
                    <a href="/"><img src={images.logo} alt="logo" className="navbar-center-logo" /></a>
                    <span className="line right-line"></span>
                </div>
            </div>
            {/* Right section of the navbar with links to events, reservations, and language selection */}
            <div className="app__navbar-section right">
                <a href="/src/pages/events.jsx" className='p__opensans navbar-link'>{t('events')}</a>
                <a href="/src/pages/reservations.jsx" className='p__opensans navbar-link'>{t('reservations')}</a>
                <div className='navbar-languages'>
                    <button type="button" className='p__opensans navbar-link' onClick={() => changeLanguage('en')}>EN</button>
                    <button type="button" className='p__opensans navbar-link' onClick={() => changeLanguage('pt')}>PT</button>
                </div>
            </div>
            {/* Hamburger menu for small screens */}
            <div className="app__navbar-smallscreen">
                <GiHamburgerMenu
                    color="#fff"
                    fontSize={27}
                    onClick={() => setToggleMenu(true)}
                />
                {/* Conditional rendering of the small screen menu */}
                {toggleMenu && (
                    <div className="app__navbar-smallscreen_overlay flex__center slide-bottom">
                        <MdOutlineRestaurantMenu
                            fontSize={27}
                            className="overlay__close"
                            onClick={() => {
                                setToggleMenu(false);
                                setToggleDropdown(false); 
                            }}
                        />
                        <ul className="app__navbar-smallscreen_links text-center">
                            <li className="p__cormorant">
                                <a href="/src/pages/menutakeaway.jsx">{t('menuTakeaway')}</a>
                            </li>
                            <li className="p__cormorant">
                                <a href="/src/pages/specialities.jsx">{t('specialities')}</a>
                            </li>
                            <li className="p__cormorant app__navbar-smallscreen_dropdown-container">
                                <a href="/src/pages/groupmenu.jsx" className="app__navbar-smallscreen_dropdown-link">{t('groupMenu')}</a>
                                <IoIosArrowDown
                                    onClick={() => setToggleDropdown(!toggleDropdown)}
                                    className={`app__navbar-smallscreen_dropdown-icon ${toggleDropdown ? 'open' : ''}`}
                                />
                                {toggleDropdown && (
                                    <div className="app__navbar-smallscreen_dropdown">
                                        <a href="/src/pages/groupmenu1.jsx" className="p__cormorant">{t('groupMenu1')}</a>
                                        <a href="/src/pages/groupmenu2.jsx" className="p__cormorant">{t('groupMenu2')}</a>
                                    </div>
                                )}
                            </li>
                            <li className="p__cormorant">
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