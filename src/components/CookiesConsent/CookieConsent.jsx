import React, { useState, useEffect } from 'react';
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
        <p className="mb-0">{t("textCookies")}<a href="/src/pages/CookiesPolicy/cookiespolicy.jsx" className="text-white"> {t("cookiesPolicy")}</a>.</p>
        <div className="cookie-buttons">
          <Button onClick={handleAccept} variant="outline-light" size="md" className="me-3 button-accept">
            {t("aceptCookies")}
          </Button>
          <Button onClick={handleDecline} variant="outline-light" size="md" className='me-3'>
            {t("rejectCookies")}
          </Button>
        </div>
      </div>
    </Alert>
  );
};

export default CookieConsent;