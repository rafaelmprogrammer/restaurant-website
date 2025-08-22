import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import './specialities.css';
import images from '../../constants/images.js';

function Specialities() {
  const { t } = useTranslation();
  return (    
    <div className="app__specialMenu section__padding app__bg">
      <div className="app__wrapper_info">
        <SubHeading title={t("specialitiesTitle")}/>
      </div>
      {/*Title*/}
      <div className="app__specialMenu-title">
        <h1 className="headtext__cormorant">{t("specialitiesSubTitle")}</h1>
      </div>
      {/*Image*/}
      <div className="app__specialMenu-menu justify-content-center align-items-center">
        <img className="app__specialMenu-menu_img" src={images.menu} alt="Special Menu" />
      </div>
    </div>      
);
}
export default Specialities;