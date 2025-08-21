import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import './cookiespolicy.css';

function CookiesPolicy() {
  const { t } = useTranslation();

  // Array de chaves para as seções da política de cookies
  const cookiesSectionsKeys = [
    'section1',
    'section2',
    'section3',
    'section4',
    'section5'
  ];

  return ( 
   <div className="app__cookiespolicy section__padding app__bg" id="cookies">
     <div className="app__wrapper_info">  
        <SubHeading title={t("cookiesPolicy")}/>
      </div>

    <div className="policy-section-grid">
      {cookiesSectionsKeys.map((key, index) => (
        <div key={index} className="policy-section">
          <div className="icon-placeholder">
            <span className="icon-x">✕</span>
          </div>
          {/* Novo contêiner para o título e o texto */}
            <div className="policy-section-content">
              <h2 className="policy-section-title">{t(`cookies_policy.sections.${key}.title`)}</h2>
              {t(`cookies_policy.sections.${key}.description`, { returnObjects: true }).map((line, lineIndex) => (
                <p key={lineIndex} className="policy-section-text">{line}</p>
              ))}
            </div>
        </div>
        ))}
     </div>
   </div> 
  );
}

export default CookiesPolicy;