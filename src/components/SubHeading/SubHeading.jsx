import React from 'react';

import { images } from '../../constants';

//Import the CSS file for SubHeading styles
import "./SubHeading.css";

/**
 * SubHeading component for secondary titles.
 * Displays a title and a decorative spoon image.
 * @param {string} title - The subtitle text.
 */

const SubHeading = ({ title, centralizarImg }) => (
  <div className="app__subHeading">
    <p className="p__cormorant flex__center">{title}</p>
    <img
      src={images.spoon}
      alt="Colher - Spoon"
      className={`spoon__img ${centralizarImg ? ' centralizada' : ''}`}
    />
  </div>
);

export default SubHeading;
