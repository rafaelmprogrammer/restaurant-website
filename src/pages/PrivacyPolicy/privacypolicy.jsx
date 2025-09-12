import React from 'react';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import images from '../../constants/images.js';

//Import data
import policySections from '../../pages/PrivacyPolicy/dataPrivacyPolicy.js'; 

//Import CSS for the privacy policy page
import './privacypolicy.css';


function PrivacyPolicy() {
  const { t } = useTranslation();
  const sections = t('privacy_policy.sections', { returnObjects: true });

  return (  
    <div className="app__privacypolicy section__padding app__bg" id="menu">
      <div className="app__wrapper_info">
        <SubHeading title={t("privacy_policy.title")}/>
      </div>

      <div className="policy-section-grid">
        {Object.values(sections).map((section, index) => (
          <div key={index} className="policy-section-block">
            {/* X's Icone */}
            <div className="icon-placeholder">
              <span className="icon-x">✕</span>
            </div>

            {/* The title is obtained directly from the data object */}
            <h2 className="p__cormorant policy-section-title text-center">{section.title}</h2>

            {/* The section text is obtained directly from the data object */}
            {section.description.map((line, lineIndex) => (
              <p key={lineIndex} className="p__opensans policy-section-text">{line}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PrivacyPolicy;
