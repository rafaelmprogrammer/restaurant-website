import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SubHeading from '../../components/SubHeading/SubHeading.jsx';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

import './reservations.css';

// Componente para a página de Reservas
function Reservations() {
    // Nota: As bibliotecas e os componentes 'SubHeading' e 'useTranslation' não estão incluídos para simplificar o exemplo, mas podem ser facilmente integrados.
    const { t } = useTranslation(); 

    // --- ESTADOS PARA A SELEÇÃO DO CABEÇALHO ---
    const [numberOfGuests, setNumberOfGuests] = useState(2);
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState('19:00');

    // --- ESTADOS PARA CONTROLAR A VISIBILIDADE DOS MODAIS ---
    const [showGuestsModal, setShowGuestsModal] = useState(false);
    const [showDateModal, setShowDateModal] = useState(false);
    const [showTimeModal, setShowTimeModal] = useState(false);

    // --- ESTADOS PARA OS DADOS DO FORMULÁRIO ---
    const [formData, setFormData] = useState({
        prefix: '',
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
    });

    // --- ESTADOS PARA MENSAGENS DE FEEDBACK E LIMITE DIÁRIO ---
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);
    const [dailyReservations, setDailyReservations] = useState(0);

    // Efeito para carregar o número de reservas do dia do localStorage
    useEffect(() => {
        const today = new Date().toLocaleDateString('pt-PT');
        const storedReservations = JSON.parse(localStorage.getItem('dailyReservations')) || {};
        const count = storedReservations[today] || 0;
        setDailyReservations(count);
    }, []);

    // Efeito para carregar o script do Google Maps e inicializar o mapa
    useEffect(() => {
        const loadGoogleMapsScript = () => {
            const script = document.createElement('script');
            const apiKey = 'REMOVED_API_KEY'; 
            script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&callback=initMap`;
            script.async = true;
            script.defer = true;
            document.head.appendChild(script);
        };

        // Função de callback para inicializar o mapa
        window.initMap = () => {
            // Coordenadas para a localização do restaurante
            const restaurantLocation = { lat: 39.7388861245753, lng: -8.802868330792872 }; 
            
            // Opções do mapa
            const mapOptions = {
                zoom: 15,
                center: restaurantLocation,
                gestureHandling: 'cooperative', // Melhora a interação em dispositivos móveis
            };

            // Cria o mapa
            const map = new window.google.maps.Map(document.getElementById('map'), mapOptions);

            // Adiciona um marcador à localização do restaurante
            new window.google.maps.Marker({
                position: restaurantLocation,
                map: map,
                title: 'Casulo Lounge',
            });
        };

        loadGoogleMapsScript();
        
        // Limpa a função global ao desmontar o componente
        return () => {
            delete window.initMap;
        };
    }, []);

    // Função para mostrar a mensagem de feedback
    const showMessage = (text, isError) => {
        setMessage(text);
        setIsError(isError);
        setTimeout(() => {
            setMessage('');
        }, 5000); // Esconde a mensagem após 5 segundos
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    // --- FUNÇÕES DE LÓGICA DO FORMULÁRIO E SUBMISSÃO ---
    const handleDateChange = (date) => {
        setSelectedDate(date);
        setShowDateModal(false); // Fecha o modal após a seleção
    };

    const handleTimeChange = (e) => {
        setSelectedTime(e.target.value);
        setShowTimeModal(false); // Fecha o modal após a seleção
    };

    const handleGuestsChange = (increment) => {
        setNumberOfGuests(prev => Math.max(1, prev + increment));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Se showGuestsModal, showDateModal ou showTimeModal estiverem abertos, não submeta o formulário
        if (showGuestsModal || showDateModal || showTimeModal) {
            return;
        }

        // Validação de campos obrigatórios
        if (!formData.firstName || !formData.lastName || !formData.email || !formData.phone) {
            showMessage(t('required_message'), true);
            return;
        }

        // Verificação do limite diário de reservas (apenas front-end)
        const today = new Date().toLocaleDateString('pt-PT');
        if (dailyReservations >= 10) {
            showMessage(t('daily_limit_reached'), true);
            return;
        }

        // 1. Coleta todos os dados para o envio
        const allData = {
            ...formData,
            numberOfGuests: numberOfGuests,
            reservationDate: selectedDate.toLocaleDateString('pt-PT'),
            reservationTime: selectedTime,
        };

        console.log('Dados completos do formulário:', allData);

        // 2. Envia os dados para o Formspree
        const formspreeUrl = 'https://formspree.io/f/meqpgddw'; 
        
        try {
            const response = await fetch(formspreeUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(allData),
            });

            if (response.ok) {
                showMessage(t('reservation_success'), false);
                
                // Atualiza a contagem de reservas no localStorage
                const storedReservations = JSON.parse(localStorage.getItem('dailyReservations')) || {};
                storedReservations[today] = (storedReservations[today] || 0) + 1;
                localStorage.setItem('dailyReservations', JSON.stringify(storedReservations));
                setDailyReservations(prev => prev + 1);

                // Limpa o formulário após o sucesso
                setFormData({
                    prefix: '',
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                });
                setNumberOfGuests(2);
                setSelectedDate(new Date());
                setSelectedTime('19:00');

            } else {
                showMessage(t('reservation_error'), true);
            }
        } catch (error) {
            console.error('Erro de envio:', error);
            showMessage(t('network_error'), true);
        }
    };

    return (
        <div className="app__reservations section__padding app__bg">
            <div className="app__wrapper_info">
              <SubHeading title={t("reservations")}/>
            </div>
            
            <div className="app__reservations-flex-container">
                {/* Lado esquerdo: Formulário de Reserva */}
                <div className="app__reservation-content">
                    {/* --- CABEÇALHO INTERATIVO DE RESERVA --- */}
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

                    {/* --- MODAL DE SELEÇÃO DE PESSOAS --- */}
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

                    {/* --- MODAL DE SELEÇÃO DE DATA --- */}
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
                    
                    {/* --- MODAL DE SELEÇÃO DE HORA --- */}
                    {showTimeModal && (
                        <div className="modal-backdrop" onClick={() => setShowTimeModal(false)}>
                            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                                <button className="modal-close-button" onClick={() => setShowTimeModal(false)}>X</button>
                                <div className="time-picker-container">
                                    <select value={selectedTime} onChange={handleTimeChange}>
                                        <option value="19:00">19:00</option>
                                        <option value="19:30">19:30</option>
                                        <option value="20:00">20:00</option>
                                        <option value="20:30">20:30</option>
                                        <option value="21:00">21:00</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- AVISO E FORMULÁRIO --- */}
                    <div className="booking-alert">
                        <span className="icon">⚠️</span>
                        <span>{t('specific_table_warning')}</span>
                    </div>
                    
                    {/* Mensagem de Feedback */}
                    {message && (
                        <div className={`message-box ${isError ? 'error' : 'success'}`}>
                            {message}
                        </div>
                    )}

                    <form className="booking-form" onSubmit={handleSubmit}>
                        <div className="form-row form-prefixes">
                            <label><input type="radio" name="prefix" value="Sr." checked={formData.prefix === 'Sr.'} onChange={handleChange} /> {t('prefix_mr')}</label>
                            <label><input type="radio" name="prefix" value="Sra." checked={formData.prefix === 'Sra.'} onChange={handleChange} /> {t('prefix_mrs')}</label>
                            <label><input type="radio" name="prefix" value="Sx." checked={formData.prefix === 'Sx.'} onChange={handleChange} /> {t('prefix_mx')}</label>
                            <label><input type="radio" name="prefix" value="Outro" checked={formData.prefix === 'Outro'} onChange={handleChange} /> {t('prefix_other')}</label>
                        </div>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('form_firstName_label')}<span className="required-star">*</span></label>
                                <input type="text" name="firstName" placeholder="Introduza o seu nome próprio" value={formData.firstName} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>{t('form_lastName_label')}<span className="required-star">*</span></label>
                                <input type="text" name="lastName" placeholder="Introduza o seu apelido" value={formData.lastName} onChange={handleChange} required />
                            </div>
                        </div>
                        
                        <div className="form-row">
                            <div className="form-group">
                                <label>{t('form_email_label')}<span className="required-star">*</span></label>
                                <input type="email" name="email" placeholder="example@domain.com" value={formData.email} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>{t('form_phone_label')}<span className="required-star">*</span></label>
                                <div className="phone-input-container">
                                    <input type="tel" name="phone" placeholder={t('form_phone_placeholder')} value={formData.phone} onChange={handleChange} required />
                                </div>
                            </div>
                        </div>

                        <div className="form-legend">
                            <span className="required-star">*</span>
                            <span>{t('required_field')}</span>
                        </div>

                        <button type="submit" className="custom__button custom__button-reservation ">{t('make_reservation_button')}</button>
                    </form>
                </div>

                {/* Lado direito: Informações de Contacto */}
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
            
            {/* Secção do Mapa */}
            <div className="app__map">
                <div id="map" className="map-container"></div>
            </div>
        </div>
    );
}

export default Reservations;