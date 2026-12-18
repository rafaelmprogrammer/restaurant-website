import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import global styles and components
import '../src/styles/index.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import CookieConsent from './components/CookiesConsent/CookieConsent';
import DemoBanner from './components/DemoBanner/DemoBanner';

// Import page components
import Home from './pages/Home/Home';
import Specialities from './pages/Specialities/specialities';
import MenuAndTakeaway from './pages/MenuAndTakeaway/menutakeaway';
import GroupMenu from './pages/GroupMenu/groupmenu';
import Reservations from './pages/Reservas/reservations';
import PrivacyPolicy from './pages/PrivacyPolicy/privacypolicy';
import GroupMenuUm from './pages/MenusIndividuais/groupmenu1';
import GroupMenuDois from './pages/MenusIndividuais/groupmenu2';
import Events from './pages/Eventos/events';
import EventsDetails from './pages/Eventos/eventDetails';
import LegalWarn from './pages/LegalWarning/legalwarn';
import CookiesPolicy from './pages/CookiesPolicy/cookiespolicy';

/**
 * Main application component.
 * Sets up client-side routing and defines the application's layout.
 */
const App = () => (
  // The main page container
  <div className="page-container">
    {/* basename lets the app run under /restaurant-website/ on GitHub Pages */}
    <Router basename={process.env.PUBLIC_URL}>
      <DemoBanner />
      <Navbar />
      <main className="app__content">
        {/* Defines the application's routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu-and-takeaway" element={<MenuAndTakeaway />} />
          <Route path="/group-menu" element={<GroupMenu />} />
          <Route path="/group-menu-one" element={<GroupMenuUm />} />
          <Route path="/group-menu-two" element={<GroupMenuDois />} />
          <Route path="/specialities" element={<Specialities />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventsDetails />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/legal-warning" element={<LegalWarn />} />
          <Route path="/cookies-policy" element={<CookiesPolicy />} />
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </Router>
  </div>
);

export default App;
