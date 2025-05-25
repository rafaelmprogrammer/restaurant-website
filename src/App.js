import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import MenuAndTakeaway from './pages/menutakeaway';
import Home from './pages/home';
import Specialities from './pages/specialities';
import GroupMenu from './pages/groupmenu';
import Reservations from './pages/reservations';

import './App.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './container/Footer/Footer';

const App = () => (
  <div>
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<MenuAndTakeaway />} />
        <Route path="/specialities" element={<Specialities />} />
        <Route path="/groupmenu" element={<GroupMenu />} />
        <Route path="/reservations" element={<Reservations />} />
        
      </Routes>
      <Footer />
    </Router>
    
    
  </div>
);

export default App;
