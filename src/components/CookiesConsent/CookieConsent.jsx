import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Alert, Button } from 'react-bootstrap';
import './CookieConsent.css'; 
import { useTranslation } from 'react-i18next';


const COOKIE_CONSENT_KEY = 'user_cookie_consent';

const CookieConsent = () => {
    const {t} = useTranslation();
    const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    //Checks whether the user preference has already been set
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consent === null) {
      //If there is no preference, display the banner
      setShowBanner(true);
    }
  }, []); 

  const handleAccept = () => {
    //Set the user preference to "accept"
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    setShowBanner(false);
  };

  const handleDecline = () => {
    //Set the user preference to "reject"
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    setShowBanner(false);
  };

  //Don't render anything if the banner should not be displayed
  if (!showBanner) {
    return null;
  }

  return (
    <Alert 
      className="cookie-banner">
      <div className="d-flex justify-content-between align-items-center">
        <p className="mb-0 p__opensans">{t("textCookies")}<Link to="/cookies-policy"> {t("cookiesPolicy")}</Link>.</p>
        <div className="cookie-buttons">
          <button onClick={handleAccept} className="me-3">
            {t("aceptCookies")}
          </button>
          <button onClick={handleDecline} className='me-3'>
            {t("rejectCookies")}
          </button>
        </div>
      </div>
    </Alert>
  );
};

export default CookieConsent;