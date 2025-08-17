import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../container/SubHeading/SubHeading.jsx'; 
import './privacypolicy.css';
import images from '../../constants/images.js';
import './privacypolicy.css'; // Import the CSS file for styling


function PrivacyPolicy() {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();

  // Lista de chaves para mapear as seções da política de privacidade
  const sectionKeys = [
    'section1',
    'section2',
    'section3',
    'section4',
    'section5',
    'section6',
    'section7'
  ];

  return ( 
    <div className="app__privacypolicy section__padding app__bg" id="menu">
      <div className="app__wrapper_info">
        <SubHeading title={t("privacy_policy.title")}/>
      </div>

    <div className="policy-section-grid">
      {/* Mapeia as chaves para renderizar cada seção */}
      {sectionKeys.map((key, index) => (
        <div key={index} className="policy-section-block">
            {/* Ícone ou placeholder do "X" */}
            <div className="icon-placeholder">
              <span className="icon-x">✕</span>
            </div>

          {/* Título da secção, agora obtido do i18n */}
          <h2 className="policy-section-title">{t(`privacy_policy.sections.${key}.title`)}</h2>

            {/* Texto da secção, agora obtido do i18n como um array */}
            {t(`privacy_policy.sections.${key}.description`, { returnObjects: true }).map((line, lineIndex) => (
              <p key={lineIndex} className="policy-section-text">{line}</p>
         ))}
        </div>
   ))}
    </div>
  </div>
);
}

export default PrivacyPolicy;