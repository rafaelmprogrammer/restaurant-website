import React from 'react';

// Importing CSS for styling the Menu Item component
import './MenuItem.css';

/**
 * Component representing a single menu item in the restaurant application, with title, price, and tags.
 * 
 * @param {string} title - The title of the menu item
 * @param {string} price - The price of the menu item
 * @param {string} tags - Additional tags or description for the menu item 
 * @returns {JSX.Element} - A JSX element representing a menu item
 */

const MenuItem = ({ title, price, tags }) => (
  <div className="app__menuitem">
    <div className="app__menuitem-head">
      {/* Render the title of the menu item */}
      <div className="app__menuitem-name">
        <p className="p__cormorant">
          {title}
        </p>
      </div>
      {/* Dash and price only when the item has its own price (group menus are priced per person) */}
      {price && <div className="app__menuitem-dash" />}
      {price && (
        <div className="app__menuitem-price">
          <p className="p__cormorant">{price}</p>
        </div>
      )}
    </div>
    {/* Render the tags or description of the menu item */}
    <div className="app__menuitem-sub">
      <p className="p__opensans">
        {tags}
      </p>
    </div>
  </div>
);

export default MenuItem;
