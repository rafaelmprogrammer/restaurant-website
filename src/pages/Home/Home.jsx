import React from 'react';
import { useTranslation } from 'react-i18next';
import './Home.css';
import { SubHeading } from '../../components';
import Gallery from './Gallery/Gallery';
import CookieConsent from '../../components/CookiesConsent/CookieConsent';


const Home = () => {

  const {t} = useTranslation();

  return (
  <div className="app__header app__wrapper section__padding app__bg">
    <div className="app__wrapper_info">
      <SubHeading title={t("chaseTheNewFlavour")} />
      <h1 className="app__header-h1">{t("homePageTitle")}</h1>
      <p className="p__opensans" style={{ margin: '2rem 0' }}>
        {t("homePageDescription")}
      </p>
      <button type="button" className="custom__button">
        <a href="/src/pages/menutakeaway.jsx">{t("exploreMenu")}</a>
      </button>
    </div>
    <div className="app__wrapper_gallery">
      <Gallery />
    </div> 
    <CookieConsent />
  </div>
)};

export default Home;
