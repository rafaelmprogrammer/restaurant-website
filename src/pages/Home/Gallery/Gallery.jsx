import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';

import { images } from '../../../constants';
import './Gallery.css';

/*Array of the images*/
const galleryImages = [images.gallery01, images.gallery02, images.gallery03, images.gallery04]

/**
 * Component for the Gallery's Card
 * @param {string} image - URL's image
 */
const GalleryCard = ({ image }) => (
  <div className="app__gallery-images_card flex__center">
    <img src={image} alt="Gallery" />
    <BsInstagram className="gallery__image-icon" />
  </div>
);

/**
 * Gallery's component that will show the horizontal carrossel 
 * Includes the navegation buttons for the scroll
 */

const Gallery = () => {

  const scrollRef = React.useRef(null);

  /**Function for the gallery's scroll 
   * @param {string} direction - 'left' to scrool for the left, 'right' for scroll to the right
  */
  const scroll = (direction) => {
    const { current } = scrollRef;

    if(direction === 'left'){
      current.scrollLeft -= 300; 
    }
    else{
      current.scrollLeft += 300; 
    }
  }
  
  return (
        <div className="app__gallery flex__center">
      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {galleryImages.map((image, index) => (
            <GalleryCard key={`gallery_image - ${index + 1}`} image={image}/>
          ))}         
        </div>
        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort className="gallery__arrow-icon" onClick={() => scroll('left')} aria-label='Scroll left - Scroll esquerda' />
          <BsArrowRightShort className="gallery__arrow-icon" onClick={() => scroll('right')} aria-label='Scroll right - Scroll direita' />
        </div>
      </div>  
    </div>
  );

}

export default Gallery;
