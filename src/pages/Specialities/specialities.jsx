import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import './specialities.css';
import images from '../../constants/images.js';

function Specialities() {
  const { t } = useTranslation();
  // Get 'specialitiesPT' or 'specialitiesEN'
  const imageKey = t('imageSpecialities'); 
  // Use the key to access the image in the “images” object
  const imageSource = images[imageKey]; 

  return (    
    <div className="app__specialMenu section__padding app__bg">
      <div className="app__wrapper_info">
        <SubHeading title={t("specialitiesSubTitle")}/>
      </div>
      {/*Image*/}
      <div className="app__specialMenu-menu justify-content-center align-items-center">
        <img className="app__specialMenu-menu_img" src={imageSource} alt="Special Menu" />
      </div>
    </div>      
);
}
export default Specialities;