import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import images from '../../constants/images.js';
import './legalwarn.css'; // Import the CSS file for styling

function LegalWarn() {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();

  return ( 
    <div className="app__legalwarn section__padding app__bg" id="menu">
      <div className="app__wrapper_info">
        <SubHeading title={t("legalWarn")}/>
    </div>

      {/* NOVO TÍTULO E TEXTO AQUI */}
      <h1 className="additional-title">{t('titleWarning')}</h1>
      {t("descriptionWarning", { returnObjects: true }).map((line, index) => (
  <p key={index}>{line}</p>
))}
 </div>
);
}

export default LegalWarn;