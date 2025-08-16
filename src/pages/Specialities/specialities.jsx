import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../container/SubHeading/SubHeading.jsx'; 
import './specialities.css';
import images from '../../constants/images.js';




function Specialities() {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();
  return (    
    <div className="app__specialMenu section__padding app__bg" id="menu">
      <div className="app__wrapper_info">
        <SubHeading title={t("specialitiesTitle")}/>
      </div>
      <div className="app__specialMenu-title">
        <h1 className="headtext__cormorant">{t("specialitiesSubTitle")}</h1>
      </div>
        <div className="app__specialMenu-menu justify-content-center align-items-center">
          <img className="app__specialMenu-menu_img" src={images.menu} alt="Menu Img" />
        </div>
      </div>      
);
}
export default Specialities;