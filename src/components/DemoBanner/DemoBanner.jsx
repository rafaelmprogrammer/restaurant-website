import React from 'react';
import { useTranslation } from 'react-i18next';
import './DemoBanner.css';

/**
 * Thin notice at the top of every page: this is a portfolio demo,
 * not the website of a real restaurant.
 */
const DemoBanner = () => {
  const { t } = useTranslation();
  return (
    <div className="demo-banner" role="note">
      {t('demoBanner')}
    </div>
  );
};

export default DemoBanner;
