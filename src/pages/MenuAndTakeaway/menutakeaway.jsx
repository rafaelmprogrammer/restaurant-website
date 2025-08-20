import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import Carousel from 'react-bootstrap/Carousel';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import {Modal, Button, Card} from 'react-bootstrap';

// Componente para o título e as classes CSS
import SubHeading from '../../container/SubHeading/SubHeading.jsx'; 
// Estilos específicos da página de MenuAndTakeaway
import './MenuAndTakeaway.css';
// Ficheiro de dados com a lista de pratos
import { pratos } from '../../constants/pratos.js';

const MenuAndTakeaway = () => {
  // Hook para tradução do conteúdo
  const { t } = useTranslation();
  // Estado para controlar o filtro ativo
  const [filtroAtivo, setFiltroAtivo] = useState('todos');
  
  const [showModal, setShowModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');

  const handleShowModal = (imageSrc) => {
    setSelectedImage(imageSrc);
    setShowModal(true);
  }

  const handleCloseModal = () => {
    setShowModal(false);
  }

  // Lista dos filtros disponíveis
  const filtros = ["todos", "carne", "peixe", "vegetariano", "entradas", "takeaway"];

  // Filtra os pratos com base no filtro ativo
  const pratosFiltrados = pratos.filter(prato => {
    // Se o filtro for "Todos", retorna todos os pratos
    if (filtroAtivo === 'todos') {
      return true;
    }
    // Caso contrário, retorna pratos que incluem a categoria do filtro
    return prato.categorias.includes(filtroAtivo);
  });

  // Função utilitária para agrupar o array de pratos em grupos (chunks)
  // Usamos isto para mostrar múltiplos cards por slide no carrossel
  const chunkArray = (array, chunkSize) => {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
  };

  // Cria grupos de 4 pratos para o carrossel
  const pratosEmGrupos = chunkArray(pratosFiltrados, 4);


  // Estado para controlar a visibilidade dos controlos do carrossel
    const [showControls, setShowControls] = useState(true);

    // Efeito para atualizar o estado quando o tamanho do ecrã muda
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 650) {
                setShowControls(false);
            } else {
                setShowControls(true);
            }
        };

        // Adiciona o event listener
        window.addEventListener('resize', handleResize);

        // Chama a função uma vez para definir o estado inicial
        handleResize();

        // Limpeza do event listener quando o componente é desmontado
        return () => window.removeEventListener('resize', handleResize);
    }, []);

  return (
    // Contentor principal da página, com classes de fundo e padding
    <div className="app__menu_takeaway section__padding app__bg">
      {/* Secção do título */}
      <div className="app__wrapper_info">
        <SubHeading title={t("menuTakeawayTitle")} />
      </div>

      {/* Secção dos botões de filtro */}
      <div className="app__menu-filtros p__opensans">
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

      {/* Carrossel de pratos */}
      <div className="app__menu-carousel">
        {/* 'indicators={false}' remove os pontos de navegação, 'controls={true}' mostra as setas */}
        <Carousel indicators={false} controls={showControls}>
          {pratosEmGrupos.map((grupo, index) => (
            // Cada 'Carousel.Item' é um slide no carrossel
            <Carousel.Item key={index}>
              <Container>
                {/* 'Row' e 'Col' do Bootstrap para criar um layout de grelha */}
                <Row className="justify-content-center">
                  {grupo.map(prato => (
                    // 'md={3}' faz com que 4 cards caibam numa linha para ecrãs médios
                    // 'xs={12}' garante que em ecrãs pequenos cada card ocupa uma linha
                    <Col xs={12} md={3} key={prato.id}>
                      <Card className="text-center card_menu">
                        {/* Imagem do prato */}
                        <Card.Img variant="top" className="carousel__image_menu" src={prato.imagem} onClick={() => handleShowModal(prato.imagem)}/>
                        <Card.Body>
                          {/* Título e descrição do prato */}
                          <Card.Title className="card_title_menu">{t(prato.nomeKey)}</Card.Title>
                          <Card.Text className="card_text_menu">{t(prato.descricaoKey)}</Card.Text>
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
      {/* NOVO CÓDIGO - A modal para exibir a imagem em grande */}
      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered className='d-flex justify-content-center align-items-center'>
        <Modal.Header closeButton>
           </Modal.Header>
           <Modal.Body className="d-flex justify-content-center">
            <img src={selectedImage} alt="Imagem do Prato" className="img-fluid" style={{ maxHeight: '80vh' }} />
            </Modal.Body>
        </Modal>
    </div>
  );
};

export default MenuAndTakeaway;