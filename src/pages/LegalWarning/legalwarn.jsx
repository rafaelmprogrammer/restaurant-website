import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import images from '../../constants/images.js';
// Import the CSS file for styling
import './legalwarn.css'; 

function LegalWarn() {
  const { t } = useTranslation();

  return ( 
    //Main container
    <div className="app__legalwarn section__padding app__bg" id="menu">
      {/*SubHeading container*/}
      <div className="app__wrapper_info">
        <SubHeading title={t("legalWarn")}/>
    </div>

      {/* Titles and paragraphs */}
      <h1 className="p__cormorant additional-title">{t('titleWarning')}</h1>
      {t("descriptionWarning", { returnObjects: true }).map((line, index) => (
  <p key={index} className='p__opensans additional-text'>{line}</p>
))}
 </div>
);
}

export default LegalWarn;