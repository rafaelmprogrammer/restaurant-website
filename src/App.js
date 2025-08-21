import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home/Home';
import Specialities from './pages/Specialities/specialities';
import MenuAndTakeaway from './pages/MenuAndTakeaway/menutakeaway';
import GroupMenu from './pages/GroupMenu/groupmenu';
import Reservations from './pages/Reservas/reservations';
import PrivacyPolicy from './pages/PrivacyPolicy/privacypolicy';

import '../src/styles/index.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import GroupMenuUm from './pages/MenusIndividuais/groupmenu1';
import GroupMenuDois from './pages/MenusIndividuais/groupmenu2';
import Events from './pages/Eventos/events';
import EventsDetails from './pages/Eventos/eventDetails';
import LegalWarn from './pages/LegalWarning/legalwarn';
import CookiesPolicy from './pages/CookiesPolicy/cookiespolicy';
import CookieConsent from './components/CookiesConsent/CookieConsent';

const App = () => (
  <div className="page-container">
    <Router>
      <Navbar />
      <main className="app__content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/src/pages/menutakeaway.jsx" element={<MenuAndTakeaway />} />
          <Route path="/src/pages/groupmenu.jsx" element={<GroupMenu />} />
          <Route path="/src/pages/groupmenu1.jsx" element={<GroupMenuUm />} />
          <Route path="/src/pages/groupmenu2.jsx" element={<GroupMenuDois />} />
          <Route path="/src/pages/specialities.jsx" element={<Specialities />} />
          <Route path="/src/pages/events.jsx" element={<Events />} />
          <Route path="/events/:id" element={<EventsDetails />} />
          <Route path="/src/pages/reservations.jsx" element={<Reservations />} />
          <Route path="/src/pages/privacypolicy.jsx" element={<PrivacyPolicy />} />
          <Route path="/src/pages/legalwarn.jsx" element={<LegalWarn />} />
          <Route path="/src/pages/cookiespolicy.jsx" element={<CookiesPolicy />} />
          
        </Routes>
      </main>
      <Footer />
      <CookieConsent />
    </Router>
    
    
  </div>
);

export default App;
