import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

//Import the MenuItem and subHeading Components
import MenuItem from '../../components/Menuitem/MenuItem.jsx';
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 

//Import the data for the Menu 1 and the images
import data from './dataMenuUm.js'; 
import images from '../../constants/images.js';

//import the CSS file for the individual menus
import './menusIndividuais.css';


function GroupMenuUm() {
  const { t } = useTranslation();

  return (
    //Main container
    <div className="app__groupMenu section__padding app__bg" id="menu">
      {/*SubHeading Container*/}
      <div className='app__wrapper_info'>
        <SubHeading title={t("specialitiesTitle")} />
      </div>
      {/*Title Container*/}
      <div className="app__groupMenu-title">
        <h1 className="headtext__cormorant">{t("groupMenu1Title")}</h1>
      </div>
      {/*Menu's Content Container*/}
      <div className="app__groupMenu-menu">
        <div className="app__groupMenu-menu_entradas flex__center">
          {/*Starters's Content*/}
          <p className="app__groupMenu-menu_heading">{t("entradas")}</p>
          <div className="app__groupMenu-menu_items">
            {/*Maps the starters's data and renders a MenuItem component for each one*/}
            {data.entradas.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)}
                price={item.price}
                tags={t(`${item.key}.tags`)}
              />
            ))}
          </div>
          {/*2nd dish's Content*/}
          <p className="app__groupMenu-menu_heading">{t("segundoPrato")}</p>
          <div className="app__groupMenu-menu_items">
            {/*Maps the 2nd dish's data and renders a MenuItem component for each one*/}
            {data.segundoPrato.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)}
                price={item.price}
                tags={t(`${item.key}.tags`)}
              />
            ))}
          </div>
        </div>

        {/*Image*/}
        <div className="app__groupMenu_knife flex__center">
          <img src={images.knife} alt="about_knife" />
        </div>

        <div className="app__groupMenu-menu_primeiroPrato flex__center">
          {/*1st dish's Content*/}
          <p className="app__groupMenu-menu_heading">{t("primeiroPrato")}</p>
          <div className="app__groupMenu-menu_items">
            {/*Maps the 1st dish's data and renders a MenuItem component for each one*/}
            {data.primeiroPrato.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)}
                price={item.price}
                tags={t(`${item.key}.tags`)}
              />
            ))}
          </div>

          {/*1st dish's Content*/}
          <p className="app__groupMenu-menu_heading">{t("bebidas")}</p>
          <div className="app__groupMenu-menu_items">
            {/*Maps the drink's data and renders a MenuItem component for each one*/}
            {data.bebidas.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)}
                price={item.price}
                tags={t(`${item.key}.tags`)}
              />
            ))}
          </div>
        </div>
      </div>
      
      {/*Call to action button*/}
      <button type="button" className="custom__button custom__button-menuGroup">
        <Link to='/reservations'>{t("reservationButton")}</Link>
      </button>
    </div>
  );
}

export default GroupMenuUm;