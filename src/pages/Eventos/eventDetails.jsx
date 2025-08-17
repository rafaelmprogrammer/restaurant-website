import React from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { events } from '../../constants/dataEvents.js';
import SubHeading from '../../container/SubHeading/SubHeading.jsx';


import './eventDetails.css';

function EventDetails() {
  const { t } = useTranslation();
  const { id } = useParams(); // Obtém o ID do evento da URL

  // Procura o evento no array 'events' usando o ID.
  // O 'id' da URL é uma string, por isso convertemos para número com parseInt().
  const event = events.find(e => e.id === parseInt(id));

  // Se o evento não for encontrado, mostra uma mensagem de erro.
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

  // Se o evento for encontrado, mostra os detalhes.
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
        {/* Podes adicionar mais imagens aqui se tiveres no teu ficheiro de dados */}
      </div>
    </div>
  );
}

export default EventDetails;