import React, { useState, useEffect } from 'react';
import { Alert, Button } from 'react-bootstrap';
import './CookieConsent.css'; // Opcional: para estilos adicionais
import { useTranslation } from 'react-i18next';
const COOKIE_CONSENT_KEY = 'user_cookie_consent';

const CookieConsent = () => {
    const {t} = useTranslation();
    const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Verifica se a preferência do utilizador já foi definida
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (consent === null) {
      // Se não houver preferência, mostra o banner
      setShowBanner(true);
    }
  }, []); // O array vazio garante que este efeito corre apenas uma vez, na montagem do componente

  const handleAccept = () => {
    // Define a preferência do utilizador como 'aceite'
    localStorage.setItem(COOKIE_CONSENT_KEY, 'accepted');
    setShowBanner(false);
    // Aqui pode adicionar lógica para ativar cookies de análise, etc.
    console.log("Cookies aceites.");
  };

  const handleDecline = () => {
    // Define a preferência do utilizador como 'rejeitado'
    localStorage.setItem(COOKIE_CONSENT_KEY, 'declined');
    setShowBanner(false);
    // Aqui pode adicionar lógica para desativar todos os cookies não essenciais
    console.log("Cookies rejeitados.");
  };

  if (!showBanner) {
    return null; // Não renderiza nada se o banner não deve ser mostrado
  }

  return (
    <Alert 
      className="cookie-banner" 
      style={{ position: 'fixed', bottom: 0, left: 0, width: '100%', margin: 0, padding: '20px', zIndex: 1000 }}
    >
      <div className="d-flex justify-content-between align-items-center">
        <p className="mb-0">{t("textCookies")}<a href="/src/pages/CookiesPolicy/cookiespolicy.jsx" className="text-white"> {t("cookiesPolicy")}</a>.</p>
        <div className="cookie-buttons">
          <Button onClick={handleAccept} variant="outline-light" size="md" className="me-3">
            {t("aceptCookies")}
          </Button>
          <Button onClick={handleDecline} variant="outline-light" size="md">
            {t("rejectCookies")}
          </Button>
        </div>
      </div>
    </Alert>
  );
};

export default CookieConsent;