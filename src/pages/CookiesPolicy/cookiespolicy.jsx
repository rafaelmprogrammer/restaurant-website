// Import React for JSX syntax and component creation.
import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 

// Import the CSS file for styling the component.
import './cookiespolicy.css';

function CookiesPolicy() {
  const { t } = useTranslation();

  // Array of keys for the cookie policy sections
  // This array is used to map over the sections in the translation file
  const cookiesSectionsKeys = [
    'section1',
    'section2',
    'section3',
    'section4',
    'section5'
  ];

  return ( 
    //Main container 
    <div className="app__cookiespolicy section__padding app__bg" id="cookies">
      <div className="app__wrapper_info"> 
        <SubHeading title={t("cookiesPolicy")}/>
      </div>

      {/*Container for the policy sections*/}
      <div className="policy-cookies-section-grid">
        {/*Maps over the keys to render each section block*/}
        {cookiesSectionsKeys.map((key, index) => (
          <div key={index} className="policy-cookies-section">
            {/*Icon*/}
            <div className="icon-placeholder-cookies">
              <span className="icon-x">✕</span>
            </div>
            
            {/*Container for the section's title and text content*/}
            <div className="policy-cookies-section-content">
              {/*Fetches the title from the translation file using the section key*/}
              <h2 className="p__cormorant policy-cookies-section-title">{t(`cookies_policy.sections.${key}.title`)}</h2>
              {/*Fetches the description, ensuring it's an array of objects*/}
              {t(`cookies_policy.sections.${key}.description`, { returnObjects: true }).map((line, lineIndex) => (
                <p key={lineIndex} className="p__opensans policy-cookies-section-text">{line}</p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div> 
  );
}

export default CookiesPolicy;
