import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';// Componente para o título e as classes CSS
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import './groupmenu.css';
import images from '../../constants/images.js';
function GroupMenu() {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();
  return (    
  <div className="app__menuGroup section__padding app__bg" id="menu">
    <div className="app__wrapper_info">
      <SubHeading title={t("groupMenuTitle")}/>
    </div>
    {/* Novo contêiner para a imagem e o texto */}
    <div className="app__menuGroup-content">
      <div className="app__menuGroup-menu">
        <img className="app__groupMenu-menu_img" src={images.menu} alt="Menu Img" />
      </div>

      {/* Novo contêiner para o texto e o botão */}
      <div className="app__menuGroup-text-button">
        <p className="p__opensans">{t("groupMenuDescription")}</p>
        <button type="button" className="custom__button"><a href="../reservations.jsx">{t("reservationButton")}</a></button>
      </div>
    </div>

  </div>      
);
}

export default GroupMenu;