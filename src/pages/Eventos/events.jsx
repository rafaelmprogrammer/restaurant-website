import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom'; // Importa a componente Link
import SubHeading from '../../components/SubHeading/SubHeading.jsx'; 
import './events.css';
import Carousel from 'react-bootstrap/Carousel';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { events } from './dataEvents.js';
import { FaBullseye } from 'react-icons/fa6';

function Events() {
  const { t } = useTranslation();
  //Creates a two-dimensional array of slides, with 6 events per slide
  const slides = [];
  for (let i = 0; i < events.length; i += 6) {
    slides.push(events.slice(i, i + 6));
  }

  return ( 
    //Main container
    <div className="app__events section__padding app__bg" id="menu">
      {/*SubHeading*/}
      <div className="app__wrapper_info">
        <SubHeading title={t("events")}/>
      </div>
      <Container className="events-carousel-container">
        <Carousel controls={true} indicators={false}>
          {slides.map((slide, index) => (
            <Carousel.Item key={index}>
              <Container>
                {/*1st line with 2 cards*/}
                <Row className="justify-content-center mb-4 gx-5">
                  {slide.slice(0, 2).map(event => (
                    <Col key={event.id} xs={12} md={6} className="mb-3">
                      <Card className='custom-event-card'>
                        <Card.Img 
                          variant="top" 
                          src={event.image} 
                          alt={t(event.titleKey)} 
                        />
                        <Card.Body className='text-center'>
                          <Card.Title className='p__cormorant custom-event-card-title'>
                            {t(event.titleKey)}
                          </Card.Title>
                          <Card.Text className='p__opensans custom-event-card-text'>
                            {t(event.textKey)}
                          </Card.Text>
                          {/* Botão "Saber Mais" agora é um link dinâmico */}
                          <Link to={`/events/${event.id}`} className='custom__button custom__button-events'>
                            Saber Mais
                          </Link>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
                
                {/*2nd line with 2 cards*/}
                <Row className="justify-content-center gx-5">
                  {slide.slice(0, 2).map(event => (
                    <Col key={event.id} xs={12} md={6} className="mb-3">
                      <Card className='custom-event-card'>
                        <Card.Img 
                          variant="top" 
                          src={event.image} 
                          alt={t(event.titleKey)} 
                        />
                        <Card.Body className='text-center'>
                          <Card.Title className='p__cormorant custom-event-card-title'>
                            {t(event.titleKey)}
                          </Card.Title>
                          <Card.Text className='p__opensans custom-event-card-text'>
                            {t(event.textKey)}
                          </Card.Text>
                          {/*Know more button*/}
                          <Link to={`/events/${event.id}`} className='custom__button custom__button-events'>
                            Saber Mais
                          </Link>
                        </Card.Body>
                      </Card>
                    </Col>
                  ))}
                </Row>
              </Container>
            </Carousel.Item>
          ))}
        </Carousel>
      </Container>
      
      {/*Call to action button to reservation*/}
      <div className="app__event-button d-flex justify-content-center align-items-center mt-5 w-100">
        <Link to="/reservations" className="custom__button d-flex justify-content-center">
          {t("reservationButton")}
        </Link>
      </div>
    </div>
  );
}

export default Events;