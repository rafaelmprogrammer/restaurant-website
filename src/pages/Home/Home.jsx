import React from 'react';
import { useTranslation } from 'react-i18next';
import './Home.css';
import { SubHeading } from '../../components';
import Gallery from './Gallery/Gallery';


const Home = () => {
  const {t} = useTranslation();

  return (
  <div className="app__header app__wrapper section__padding app__bg">
    <div className="app__wrapper_info">
      <SubHeading title={t("chaseTheNewFlavour")} />
      <h1 className="app__header-h1">{t("homePageTitle")}</h1>
      <p className="p__opensans home__description">
        {t("homePageDescription")}
      </p>
      <button type="button" className="custom__button home__button">
        <a href="/src/pages/menutakeaway.jsx">{t("exploreMenu")}</a>
      </button>
    </div>
    <div className="app__wrapper_gallery">
      <Gallery />
    </div> 
  </div>
)};

export default Home;
