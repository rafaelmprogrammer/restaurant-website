import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import MenuItem from '../../components/Menuitem/MenuItem.jsx';
import { dataMenuDois } from '../../constants'; 
import SubHeading from '../../container/SubHeading/SubHeading.jsx'; 
import './menusIndividuais.css';
import images from '../../constants/images.js';

function GroupMenuDois() {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();

  return (    
    <div className="app__groupMenu section__padding app__bg" id="menu">
        <div className='app__wrapper_info'>
          <SubHeading title="Menu that fits palatte" /> 
        </div>
      <div className="app__groupMenu-title">
        <h1 className="headtext__cormorant">Group Menu 2</h1>
      </div>
      <div className="app__groupMenu-menu">
        <div className="app__groupMenu-menu_entradas flex__center">
          <p className="app__groupMenu-menu_heading">Entradas</p>
          <div className="app__groupMenu-menu_items">
            {dataMenuDois.entradas.map((entradas, index) => (
              <MenuItem
                key={entradas.title + index}
                title={entradas.title}
                price={entradas.price}
                tags={entradas.tags}
              />
            ))}
          </div>
          <p className="app__groupMenu-menu_heading">2º Prato</p>
          <div className="app__groupMenu-menu_items">
            {dataMenuDois.segundoPrato.map((segundoPrato, index) => (
              <MenuItem
                key={segundoPrato.title + index}
                title={segundoPrato.title}
                price={segundoPrato.price}
                tags={segundoPrato.tags}
              />
            ))}
          </div>
        </div>

        <div className="app__grupMenu_knife flex__center">
          <img src={images.knife} alt="about_knife" />
        </div>

        <div className="app__groupMenu-menu_primeiroPrato flex__center">
          <p className="app__groupMenu-menu_heading">1º Prato</p>
          <div className="app__groupMenu-menu_items">
            {dataMenuDois.primeiroPrato.map((primeiroPrato, index) => (
              <MenuItem
                key={primeiroPrato.title + index}
                title={primeiroPrato.title}
                price={primeiroPrato.price}
                tags={primeiroPrato.tags}
              />
            ))}
          </div>

          <p className="app__groupMenu-menu_heading">Bebidas</p>
          <div className="app__groupMenu-menu_items">
            {dataMenuDois.bebidas.map((bebidas, index) => (
              <MenuItem
                key={bebidas.title + index}
                title={bebidas.title}
                price={bebidas.price}
                tags={bebidas.tags}
              />
            ))}
          </div>
        </div>
      </div>
      
        <button type="button" className="custom__button custom__button-menuGroup">
          <a href='../reservations.jsx'>Reservation</a>
        </button>
    </div>
);
}

export default GroupMenuDois;