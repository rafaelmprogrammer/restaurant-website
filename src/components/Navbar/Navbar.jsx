
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
import { IoIosArrowDown } from 'react-icons/io';

//Importing the Link's component for navegation (using this component for efficient client-side navigation)
import { Link, useLocation } from 'react-router-dom';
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

    const location = useLocation(); 

    // Render the Navbar component
    return (
        <nav className="app__navbar">
            {/* Left section of the navbar with links to menu and specialities */}
            <div className="app__navbar-section left">
                <Link
                    to="/menu-and-takeaway"
                    className={`p__opensans navbar-link${location.pathname === '/menu-and-takeaway' ? ' active' : ''}`}
                >
                    {t('menu')}
                </Link>
                <div className="navbar-dropdown">
                    <Link
                        to="/group-menu"
                        className={`p__opensans navbar-link${location.pathname === '/group-menu' ? ' active' : ''}`}
                    >
                        {t('groupMenu')}
                    </Link>
                    <div className="navbar-dropdown-content">
                        <Link to="/group-menu-one" className={`p__opensans navbar-link${location.pathname === '/group-menu-one' ? ' active' : ''}`}>{t('groupMenu1')}</Link>
                        <Link to="/group-menu-two"className={`p__opensans navbar-link${location.pathname === '/group-menu-two' ? ' active' : ''}`}>{t('groupMenu2')}</Link>
                    </div>
                </div>
                <Link to="/specialities" className={`p__opensans navbar-link${location.pathname === '/specialities' ? ' active' : ''}`}>{t('specialities')}</Link> 
            </div>
            {/* Center section of the navbar with the logo */}
            <div className="app__navbar-logo-center">
                <div className="logo-with-lines">
                    <span className="line left-line"></span>
                    <Link to="/"><img src={images.logo} alt="logo" className="navbar-center-logo" /></Link>
                    <span className="line right-line"></span>
                </div>
            </div>
            {/* Right section of the navbar with links to events, reservations, and language selection */}
            <div className="app__navbar-section right">
                <Link to="/events" className={`p__opensans navbar-link${location.pathname === '/events' ? ' active' : ''}`}>{t('events')}</Link>
                <Link to="/reservations" className={`p__opensans navbar-link${location.pathname === '/reservations' ? ' active' : ''}`}>{t('reservations')}</Link>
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
                                <Link to="/menu-and-takeaway">{t('menuTakeaway')}</Link>
                            </li>
                            <li className="p__cormorant">
                                <Link to="/specialities">{t('specialities')}</Link>
                            </li>
                            <li className="p__cormorant app__navbar-smallscreen_dropdown-container">
                                <Link to="/group-menu" className="app__navbar-smallscreen_dropdown-link">{t('groupMenu')}</Link>
                                <IoIosArrowDown
                                    onClick={() => setToggleDropdown(!toggleDropdown)}
                                    className={`app__navbar-smallscreen_dropdown-icon ${toggleDropdown ? 'open' : ''}`}
                                />
                                {toggleDropdown && (
                                    <div className="app__navbar-smallscreen_dropdown">
                                        <Link to="/group-menu-one" className="p__cormorant">{t('groupMenu1')}</Link>
                                        <Link to="/group-menu-two" className="p__cormorant">{t('groupMenu2')}</Link>
                                    </div>
                                )}
                            </li>
                            <li className="p__cormorant">
                                <Link to="/reservations">{t('reservations')}</Link>
                            </li>
                        </ul>
                    </div>
                )}
            </div>
        </nav>
    );
};
export default Navbar;