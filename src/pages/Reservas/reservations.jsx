import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './reservations.css';

//Component for managing reservations and forms
function Reservations() {
  const { t } = useTranslation();

  const availableTimes = ['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00', '22:00'];
  const [numberOfGuests, setNumberOfGuests] = useState(2);
  const [selectedDate, setSelectedDate] = useState(new Date());
  // Sets the initial time state to the next available time
  const [selectedTime, setSelectedTime] = useState(() => {
    const now = new Date();
    const isToday = now.toDateString() === new Date().toDateString();
    
    // If not today, the default value is the first available hour
    if (!isToday) {
      return availableTimes[0];
    }
    
    // Find the next available time slot for today
    const nextAvailableTime = availableTimes.find(time => {
      const [hours, minutes] = time.split(':').map(Number);
      const timeSlot = new Date();
      timeSlot.setHours(hours, minutes, 0, 0);
      return timeSlot > now;
    });

    // Returns the next available time or the first one, if all have already passed
    return nextAvailableTime || availableTimes[0];
  });
  const [showGuestsModal, setShowGuestsModal] = useState(false);
  const [showDateModal, setShowDateModal] = useState(false);
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [formData, setFormData] = useState({
    prefix: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  });

  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [dailyReservations, setDailyReservations] = useState(0);

  //Load the daily reservation count from localStorage
  useEffect(() => {
    const today = new Date().toLocaleDateString('pt-PT');
    const storedReservations = JSON.parse(localStorage.getItem('dailyReservations')) || {};
    const count = storedReservations[today] || 0;
    setDailyReservations(count);
  }, []);

  //Logic for loading the Google Maps script and initialising the map
  useEffect(() => {
    const loadGoogleMapsScript = () => {
      const script = document.createElement('script');
      const apiKey =process.env.REACT_APP_GOOGLE_MAPS_API_KEY;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    };

    window.initMap = () => {
      const restaurantLocation = { lat: 39.7388861245753, lng: -8.802868330792872 };
      const mapOptions = {
        zoom: 15,
        center: restaurantLocation,
        gestureHandling: 'cooperative',
      };
      const map = new window.google.maps.Map(document.getElementById('map'), mapOptions);
      new window.google.maps.Marker({
        position: restaurantLocation,
        map: map,
        title: 'Casulo Lounge',
      });
    };

    loadGoogleMapsScript();
    
    return () => {
      delete window.initMap;
    };
  }, []);

  const showFeedbackMessage = (text, isError) => {
    setMessage(text);
    setIsError(isError);
    setTimeout(() => {
      setMessage('');
    }, 5000);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
    setShowDateModal(false);
  };

  const handleTimeChange = (e) => {
    setSelectedTime(e.target.value);
    setShowTimeModal(false);
  };

  const handleGuestsChange = (increment) => {
    setNumberOfGuests(prev => {
      const newCount = prev + increment; 
      return Math.max(1, Math.min(30, newCount));
      });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (showGuestsModal || showDateModal || showTimeModal) {
    return;
  }

  if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
    showFeedbackMessage(t('required_message'), true);
    return;
  }

  //The phone number must have 9 numbers
  const phoneDigits = formData.phone.replace(/\D/g, ''); 
    if (phoneDigits.length !== 9) {
      showFeedbackMessage(t('invalid_phone_message'), true);
      return;
  }
  
  // Daily booking limit
  const selectedDateString = selectedDate.toLocaleDateString('pt-PT');
  const storedReservations = JSON.parse(localStorage.getItem('dailyReservations')) || {};
  const dailyReservationsForSelectedDate = storedReservations[selectedDateString] || 0;

  if (dailyReservationsForSelectedDate >= 10) {
    showFeedbackMessage(t('daily_limit_reached'), true);
    return;
  }

  const allData = {
    ...formData,
    numberOfGuests: numberOfGuests,
    reservationDate: selectedDateString,
    reservationTime: selectedTime,
  };

  const formspreeUrl = 'https://formspree.io/f/mldlknov';
  
  try {
    // Sends the form data to Formspree
    const response = await fetch(formspreeUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(allData),
    });

    if (response.ok) {
      showFeedbackMessage(t('reservation_success'), false);
      
      storedReservations[selectedDateString] = (storedReservations[selectedDateString] || 0) + 1;
      localStorage.setItem('dailyReservations', JSON.stringify(storedReservations));
      
      // Since the state tracks the current day, it's safer to not update it here
      // setDailyReservations(prev => prev + 1);
      
      setFormData({
        prefix: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
      });
      setNumberOfGuests(2);
      setSelectedDate(new Date());
      setSelectedTime('12:00');
    } else {
      showFeedbackMessage(t('reservation_error'), true);
    }
  } catch (error) {
    console.error('Submission error:', error);
    showFeedbackMessage(t('network_error'), true);
  }
};

  return (
    //Main container
    <div className="app__reservations section__padding app__bg">
        {/*Title*/}
      <div className="app__wrapper_info">
        <SubHeading title={t("reservations")}/>
      </div>
      {/*Forms*/}
      <div className="app__reservations-flex-container">
        <div className="app__reservation-content">
            {/*Forms Header*/}
            <div className="booking-header">
                <button className="header-item" onClick={() => setShowGuestsModal(true)}>
                <span className="icon">👤</span>
                <span>{t('guests_count', { count: numberOfGuests })}</span>
                </button>
                <button className="header-item" onClick={() => setShowDateModal(true)}>
                <span className="icon">🗓️</span>
                <span>{selectedDate.toLocaleDateString('pt-PT', { weekday: 'long', day: '2-digit', month: '2-digit' })}</span>
                </button>
                <button className="header-item" onClick={() => setShowTimeModal(true)}>
                <span className="icon">⏰</span>
                <span>{selectedTime}</span>
                </button>
          </div>

          {showGuestsModal && (
            <div className="modal-backdrop" onClick={() => setShowGuestsModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-button" onClick={() => setShowGuestsModal(false)}>X</button>
                <div className="guests-picker-container">
                  <button onClick={() => handleGuestsChange(-1)}>-</button>
                  <span>{numberOfGuests}</span>
                  <button onClick={() => handleGuestsChange(1)}>+</button>
                </div>
              </div>
            </div>
          )}

          {showDateModal && (
            <div className="modal-backdrop" onClick={() => setShowDateModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-button" onClick={() => setShowDateModal(false)}>X</button>
                <div className="date-picker-container">
                  <Calendar
                    onChange={handleDateChange}
                    value={selectedDate}
                    locale="pt-PT"
                    minDate={new Date()}
                  />
                </div>
              </div>
            </div>
          )}
          
          {showTimeModal && (
            <div className="modal-backdrop" onClick={() => setShowTimeModal(false)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-button" onClick={() => setShowTimeModal(false)}>X</button>
                <div className="time-picker-container">
                  <select value={selectedTime} onChange={handleTimeChange}>
                    {['12:00', '13:00', '14:00', '18:00', '19:00', '20:00', '21:00', '22:00'].map(time => {
                      const now = new Date();
                      const [hours, minutes] = time.split(':').map(Number);
                      
                      // Create a Date object for the selected date and the current time option
                      const timeToCompare = new Date(
                        selectedDate.getFullYear(),
                        selectedDate.getMonth(),
                        selectedDate.getDate(),
                        hours,
                        minutes
                      );
                      
                      const isToday = selectedDate.toDateString() === now.toDateString();
                      const isDisabled = isToday && (timeToCompare < now);

                      return (
                        <option key={time} value={time} disabled={isDisabled}>
                          {time}
                        </option>
                      );
                    })}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/*Additional information*/}
          <div className="booking-alert">
            <span className="icon">⚠️</span>
            <span>{t('specific_table_warning')}</span>
          </div>
          
          {message && (
            <div className={`message-box ${isError ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        
            {/*Contact Forms*/}
            <form className="booking-form" onSubmit={handleSubmit}>
                {/*Prefixes*/}
                <div className="form-row form-prefixes">
                <label><input type="radio" name="prefix" value="Sr." checked={formData.prefix === 'Sr.'} onChange={handleInputChange} /> {t('prefix_mr')}</label>
                <label><input type="radio" name="prefix" value="Sra." checked={formData.prefix === 'Sra.'} onChange={handleInputChange} /> {t('prefix_mrs')}</label>
                <label><input type="radio" name="prefix" value="Sx." checked={formData.prefix === 'Sx.'} onChange={handleInputChange} /> {t('prefix_mx')}</label>
                <label><input type="radio" name="prefix" value="Outro" checked={formData.prefix === 'Outro'} onChange={handleInputChange} /> {t('prefix_other')}</label>
                </div>
                
                {/*Name*/}
                <div className="form-row">
                <div className="form-group">
                    <label>{t('form_firstName_label')}<span className="required-star">*</span></label>
                    <input type="text" name="firstName" placeholder="Enter your first name" value={formData.firstName} onChange={handleInputChange} required />
                </div>
                <div className="form-group">
                    <label>{t('form_lastName_label')}<span className="required-star">*</span></label>
                    <input type="text" name="lastName" placeholder="Enter your last name" value={formData.lastName} onChange={handleInputChange} required />
                </div>
                </div>
                {/*Email*/}
                <div className="form-row">
                <div className="form-group">
                    <label>{t('form_email_label')}<span className="required-star">*</span></label>
                    <input type="email" name="email" placeholder="example@domain.com" value={formData.email} onChange={handleInputChange} required />
                </div>
                {/*Phone*/}
                <div className="form-group">
                    <label>{t('form_phone_label')}<span className="required-star">*</span></label>
                    <div className="phone-input-container">
                    <input type="tel" name="phone" placeholder={t('form_phone_placeholder')} value={formData.phone} onChange={handleInputChange} required />
                    </div>
                </div>
                </div>
                {/*Required Information*/}
                <div className="form-legend">
                <span className="required-star">*</span>
                <span>{t('required_field')}</span>
                </div>
                {/*Submite Button*/}
                <button type="submit" className="custom__button custom__button-reservation ">{t('make_reservation_button')}</button>
            </form>
        </div>

        {/*Contact Information*/}
        <div className="app__find-us-content">
          <h2 className="headtext__cormorant">{t('find_us')}</h2>
          <div className="app__wrapper-content">
            <p className="p__opensans">{t('address')}</p>
            <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>{t('opening_hours')}</p>
            <p className="p__opensans">{t('weekday_hours')}</p>
            <p className="p__opensans">{t('weekend_hours')}</p>
          </div>
        </div>
      </div>
      {/*Map*/}
      <div className="app__map">
        <div id="map" className="map-container"></div>
      </div>
    </div>
  );
}

export default Reservations;
