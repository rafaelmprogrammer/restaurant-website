import React from 'react';
import CookieConsent from '../components/CookiesConsent/CookieConsent';

import {
  Header,
} from '../container';

function Home() {
  return (    
  <div>
        <Header />
        <CookieConsent />
  </div>
);
}

export default Home;