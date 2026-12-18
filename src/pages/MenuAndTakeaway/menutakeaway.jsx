import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Carousel from 'react-bootstrap/Carousel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {Modal, Card} from 'react-bootstrap';

//Import SubHeading Component
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
//Import the styles for the Menu and Takeaway page
import './MenuAndTakeaway.css';
//Import data with the list of dishes
import { pratos } from './pratos.js';

/**
 * Component that show the menu including the takeaway menu through filters
 */


const MenuAndTakeaway = () => {
  const { t } = useTranslation();
  //State to controll the active filter 
  const [filtroAtivo, setFiltroAtivo] = useState('todos');
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  //Show the images in a "pop-up" when the user clicks in the image
  const handleShowModal = (imageSrc) => {
    setSelectedImage(imageSrc);
    setShowModal(true);
  }

  //Close the "pop-up" when the user clicks in the screen
  const handleCloseModal = () => {
    setShowModal(false);
  }

  //List of available filters
  const filtros = ["todos", "carne", "peixe", "vegetariano", "entradas", "takeaway"];

  //Filters dishes based on the active filter
  const pratosFiltrados = pratos.filter(prato => {
    //If the filter is ‘All’, it returns all dishes
    if (filtroAtivo === 'todos') {
      return true;
    }
    //Otherwise, it returns dishes that include the filter category
    return prato.categorias.includes(filtroAtivo);
  });

  // Utility function to group the array of dishes into chunks
  // We use this to display multiple cards per slide in the carousel
  const chunkArray = (array, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  };

  //Shows 4 dishes in the carousel 
  const pratosEmGrupos = chunkArray(pratosFiltrados, 4);


  //State to control the visibility of the controls of the carousel 
    const [showControls, setShowControls] = useState(true);

    //Effect to update the state when the screen size changes
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 650) {
                setShowControls(false);
            } else {
                setShowControls(true);
            }
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);

  return (
    //Main container of the page 
    <div className="app__menu_takeaway section__padding app__bg">
      {/* Title Section */}
      <div className="app__wrapper_info">
        <SubHeading title={t("menuTakeawayTitle")} />
      </div>

      {/* Filters Section */}
      <div className="p__opensans app__menu-filtros">
        {filtros.map(filtro => (
          <button
            key={filtro}
            className={`btn-filtro ${filtroAtivo === filtro ? 'ativo' : ''}`}
            onClick={() => setFiltroAtivo(filtro)}
          >
            {t(filtro)}
          </button>
        ))}
      </div>

      {/* Carousel */}
      <div className="app__menu-carousel">
        {/* key: changing the filter restarts the carousel on its first slide,
            otherwise it could stay on a slide that no longer exists and show nothing */}
        <Carousel key={filtroAtivo} indicators={false} controls={showControls}>
          {pratosEmGrupos.map((grupo, index) => (
            <Carousel.Item key={index}>
              <Container>
                <Row className="justify-content-center">
                  {grupo.map(prato => (
                    <Col xs={12} md={3} key={prato.id}>
                      <Card className="text-center card_menu">
                        <Card.Img variant="top" className="carousel__image_menu" src={prato.imagem} onClick={() => handleShowModal(prato.imagem)}/>
                        <Card.Body>
                          <Card.Title className="p__cormorant card_title_menu">{t(prato.nomeKey)}</Card.Title>
                          <Card.Text className="p__opensans card_text_menu">{t(prato.descricaoKey)}</Card.Text>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Container>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
      {/* Pop-up Window*/}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered className='d-flex justify-content-center align-items-center'>
           <Modal.Body className="d-flex justify-content-center">
            <img src={selectedImage} alt="Dish Image-Imagem do Prato" className="img-fluid img-modal" />
            </Modal.Body>
      </Modal>
    </div>
  );
};

export default MenuAndTakeaway;