# Casulo Lounge - Website

Este é o website oficial do restaurante Casulo Lounge, desenvolvido em React. Permite aos utilizadores consultar menus, especialidades, eventos, efetuar reservas online e muito mais.

## Índice

- [Sobre](#sobre)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Setup e Configuração](#setup-e-configuração)
  - [Requisitos do Ambiente](#requisitos-do-ambiente)
  - [Como Executar o Projeto](#como-executar-o-projeto)
  - [Variáveis de Ambiente](#variáveis-de-ambiente)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Internacionalização](#internacionalização)
- [Licença](#licença)
- [Contacto](#contacto)

---

## Sobre

Este projeto visa proporcionar uma experiência digital moderna para os clientes do Casulo Lounge, permitindo reservas online, consulta de menus e informações sobre eventos.

## Funcionalidades

- Consulta de menus e especialidades
- Reservas online com validação e limite diário
- Visualização de localização no Google Maps
- Suporte a múltiplos idiomas (Português e Inglês)
- Consentimento de cookies
- Responsivo para dispositivos móveis

## Tecnologias Utilizadas

- [React](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [react-i18next](https://react.i18next.com/) (internacionalização)
- [React Bootstrap](https://react-bootstrap.github.io/)
- [Google Maps JavaScript API](https://developers.google.com/maps/documentation/javascript)
- [Formspree](https://formspree.io/) (envio de formulários)
- CSS personalizado

## Setup e Configuração

### Requisitos do Ambiente

- Node.js (v16 ou superior)
- npm (Node Package Manager)
- Editor de código (ex: VS Code)
- Git (opcional)

### Como Executar o Projeto

1. **Clonar o repositório**
   ```bash
   git clone https://github.com/teu-utilizador/casulo-lounge.git
   cd casulo-lounge
   ```

2. **Instalar as dependências**
   ```bash
   npm install
   ```

3. **Configurar variáveis de ambiente**
   - Cria um ficheiro `.env` na raiz do projeto com a tua chave da API do Google Maps:
     ```
     REACT_APP_GOOGLE_MAPS_API_KEY=a_tua_chave_google_maps
     ```

4. **Iniciar o servidor de desenvolvimento**
   ```bash
   npm start
   ```
   O site ficará disponível em [http://localhost:3000](http://localhost:3000).

### Variáveis de Ambiente

- `REACT_APP_GOOGLE_MAPS_API_KEY`: Chave da API do Google Maps.

> **Nota:** Nunca partilhes o ficheiro `.env` publicamente.

## Estrutura de Pastas

```
src/
  components/      # Componentes reutilizáveis (Navbar, Footer, etc.)
  pages/           # Páginas principais (reservas, eventos, etc.)
  i18n.js          # Configuração de internacionalização
  App.js           # Componente principal
  index.js         # Ponto de entrada da aplicação
public/
  index.html
.env               # Variáveis de ambiente (não incluído no repositório)
```

## Internacionalização

O site suporta Português e Inglês. O utilizador pode alternar entre idiomas na barra de navegação. As traduções são geridas com `react-i18next`.

## Licença

Este projeto é apenas para fins educativos e não deve ser utilizado para fins comerciais sem autorização.

## Contacto

Para dúvidas ou sugestões, contacta: [rafaelmatos.programmer@gmail.com](mailto:rafaelmatos.programmer@gmail.com)

---