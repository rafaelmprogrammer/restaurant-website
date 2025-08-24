import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { events } from './dataEvents.js';
import SubHeading from '../../components/SubHeading/SubHeading.jsx';


import './eventDetails.css';

function EventDetails() {
  const { t } = useTranslation();
  const { id } = useParams(); //Gets the ID of the URL 's Event

  //Search for the event in the events array 
  const event = events.find(e => e.id === parseInt(id));

  //If the event isn't found will appear a error message
  if (!event) {
    return (
      <div className="app__events-details section__padding app__bg">
        <div className="app__wrapper_info">
          <SubHeading title={t("eventNotFound")} />
          <p className="p__opensans">{t("eventNotFoundMessage")}</p>
        </div>
      </div>
    );
  }

  //If the event is found will show the details of the event
  return (
    <div className="app__events-details section__padding app__bg">
      <div className="app__wrapper_info">
        <SubHeading title={t("events")} />
      </div>
      <div className="app__event-details-content">
        <h1 className="headtext__cormorant">{t(event.titleKey)}</h1>
        <p className="p__opensans">{t(event.textKey)}</p>
      </div>
      <div className="app__event-images">
        <img 
          src={event.image} 
          alt={t(event.titleKey)} 
          className="event-image" 
          style={{ maxWidth: '100%', height: 'auto', borderRadius: '15px' }} 
        />
      </div>
    </div>
  );
}

export default EventDetails;