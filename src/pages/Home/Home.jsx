import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
//Import SubHeading component
import { SubHeading } from '../../components';
import { images } from '../../constants';
//Import css file for the home page
import './Home.css';

/*Array of the images*/
const galleryImages = [images.gallery01, images.gallery02, images.gallery03, images.gallery04]

const Home = () => {
  //Hook to acess the function for traduction 
  const {t} = useTranslation();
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
      
      {/*Container with the text and button*/}
      <div className="app__gallery-content">
        {/*SubHeading component*/}
        <SubHeading title={t("chaseTheNewFlavour")}/>
        <h1 className="headtext__cormorant">{t("homePageTitle")}</h1>
        <p className="p__opensans">{t("homePageDescription")}</p>
        {/*Call to action button*/}
        <button type="button" className="custom__button">
          <Link to="/menu-and-takeaway">{t("exploreMenu")}</Link>
        </button>
      </div>
      {/*Container with the gallery*/}
      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {galleryImages.map((image, index) => (
            <div className="app__gallery-images_card flex__center" key={`gallery_image-${index + 1}`}>
              <img src={image} alt="Gallery" />
              <BsInstagram className="gallery__image-icon" />
            </div>
          ))}
        </div>
        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort className="gallery__arrow-icon" onClick={() => scroll('left')} />
          <BsArrowRightShort className="gallery__arrow-icon" onClick={() => scroll('right')} />
        </div>
      </div>  
    </div>
  );

}

export default Home;
