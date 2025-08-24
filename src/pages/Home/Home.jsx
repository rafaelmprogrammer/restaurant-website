import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
//Import SubHeading and Gallery components
import { SubHeading } from '../../components';
import Gallery from './Gallery/Gallery';
//Import css file for the home page
import './Home.css';


const Home = () => {
  //Hook to acess the function for traduction 
  const {t} = useTranslation();

  return (
  //Main container
  <div className="app__header app__wrapper section__padding app__bg">
    {/*Container with the text and button*/}
    <div className="app__wrapper_info">
      {/*SubHeading component*/}
      <SubHeading title={t("chaseTheNewFlavour")} />
      <h1 className="app__header-h1">{t("homePageTitle")}</h1>
      <p className="p__opensans home__description">
        {t("homePageDescription")}
      </p>
      {/*Call to action button*/}
      <button type="button" className="custom__button home__button">
        <Link to="/menu-and-takeaway">{t("exploreMenu")}</Link>
      </button>
    </div>
    {/*Container with the gallery component*/}
    <div className="app__wrapper_gallery">
      <Gallery />
    </div> 
  </div>
)};

export default Home;
