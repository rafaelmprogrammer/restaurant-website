import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/home';
import Specialities from './pages/specialities';
import MenuAndTakeaway from './pages/menutakeaway';
import GroupMenu from './pages/groupmenu';
import Reservations from './pages/reservations';
import PrivacyPolicy from './pages/privacypolicy';

import './App.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './container/Footer/Footer';

const App = () => (
  <div>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/src/pages/menutakeaway.jsx" element={<MenuAndTakeaway />} />
        <Route path="/src/pages/specialities.jsx" element={<Specialities />} />
        <Route path="/src/pages/groupmenu.jsx" element={<GroupMenu />} />
        <Route path="/src/pages/reservations.jsx" element={<Reservations />} />
        <Route path="/src/pages/privacypolicy.jsx" element={<PrivacyPolicy />} />
        
      </Routes>
      <Footer />
    </Router>
    
    
  </div>
);

export default App;
