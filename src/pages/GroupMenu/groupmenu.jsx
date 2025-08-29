import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import images from '../../constants/images.js';
import './groupmenu.css';

function GroupMenu() {
  const { t } = useTranslation();
  return (  
  //Title of the page using SubHeading component  
  <div className="app__menuGroup section__padding app__bg">
    <div className="app__wrapper_info">
      <SubHeading title={t("groupMenuTitle")}/>
    </div>

    {/*Image*/}
    <div className="app__menuGroup-content">
      <div className="app__menuGroup-menu">
        <img className="app__groupMenu-menu_img" src={images.groupMenu} alt="Menu" />
      </div>

      {/* Text and Button*/}
      <div className="app__menuGroup-text-button">
        <p className="p__opensans">{t("groupMenuDescription")}</p>
        <button type="button" className="custom__button"><Link to="/reservations">{t("reservationButton")}</Link></button>
      </div>
    </div>

  </div>      
);
}

export default GroupMenu;