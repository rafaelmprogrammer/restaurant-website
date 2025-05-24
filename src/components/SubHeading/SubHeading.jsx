import React from 'react';

import { images } from '../../constants';

const SubHeading = ({ title, centralizarImg }) => (
  <div style={{ marginBottom: '1rem' }}>
    <p className="p__cormorant flex__center">{title}</p>
    <img
      src={images.spoon}
      alt="spoon"
      className={`spoon__img ${centralizarImg ? ' centralizada' : ''}`}
    />
  </div>
);

export default SubHeading;
