import React from 'react';
import { useTranslation } from 'react-i18next';
import MenuItem from '../../components/Menuitem/MenuItem.jsx';
import data from '../../constants/dataMenuDois.js'; // <-- CORRIGIDO AQUI
import SubHeading from '../../container/SubHeading/SubHeading.jsx'; 
import './menusIndividuais.css';
import images from '../../constants/images.js';

function GroupMenuDois() {
  const { t } = useTranslation();

  return (
    <div className="app__groupMenu section__padding app__bg" id="menu">
      <div className='app__wrapper_info'>
        <SubHeading title={t("specialitiesTitle")} /> {/* A Tradução já é aplicada no SubHeading */}
      </div>
      <div className="app__groupMenu-title">
        <h1 className="headtext__cormorant">{t("groupMenu2Title")}</h1>
      </div>
      <div className="app__groupMenu-menu">
        <div className="app__groupMenu-menu_entradas flex__center">
          <p className="app__groupMenu-menu_heading">{t("entradas")}</p>
          <div className="app__groupMenu-menu_items">
            {data.entradas.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)} // <-- AQUI É ONDE A TRADUÇÃO ACONTECE!
                price={item.price}
                tags={t(`${item.key}.tags`)} // <-- AQUI TAMBÉM!
              />
            ))}
          </div>
          <p className="app__groupMenu-menu_heading">{t("segundoPrato")}</p>
          <div className="app__groupMenu-menu_items">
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

        <div className="app__grupMenu_knife flex__center">
          <img src={images.knife} alt="about_knife" />
        </div>

        <div className="app__groupMenu-menu_primeiroPrato flex__center">
          <p className="app__groupMenu-menu_heading">{t("primeiroPrato")}</p>
          <div className="app__groupMenu-menu_items">
            {data.primeiroPrato.map((item, index) => (
              <MenuItem
                key={item.key + index}
                title={t(`${item.key}.title`)}
                price={item.price}
                tags={t(`${item.key}.tags`)}
              />
            ))}
          </div>

          <p className="app__groupMenu-menu_heading">{t("bebidas")}</p>
          <div className="app__groupMenu-menu_items">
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
      
      <button type="button" className="custom__button custom__button-menuGroup">
        <a href='../reservations.jsx'>{t("reservationButton")}</a>
      </button>
    </div>
  );
}

export default GroupMenuDois;