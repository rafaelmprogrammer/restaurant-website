//ficheiro responsável pela tradução do site

import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      menu: "Menu",
      groupMenu: "Group Menu",
      groupMenu1: "Group Menu 1",
      groupMenu2: "Group Menu 2",
      specialities: "Specialities",
      events: "Events",
      reservations: "Reservations",
      menuTakeaway: "Menu & Takeaway",
      footerText: "Casulo Lounge. All Rights reserved.",
      privacyPolicy: "Privacy Policy",
      legalWarn: "Legal Warning",
      cookiesPolicy: "Cookies Policy",
      chaseTheNewFlavour: "Chase the new flavour",
      homePageTitle: "The Key to Fine Dining",
      homePageDescription: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.",
      exploreMenu: "Explore Menu",
      menuTakeawayTitle: "Menu & Takeaway",
      todos: "All",
      carne: "Meat",
      peixe: "Fish",
      vegetariano: "Vegetarian",
      entradas: "Starters",
      takeaway: "Takeaway",
      bifePortuguesaNome: "Bife à Portuguesa",
      bifePortuguesaDescricao: "Grilled beef steak with egg and fries.",
      bacalhauBrasNome: "Bacalhau à Brás",
      bacalhauBrasDescricao: "A Portuguese classic with shredded cod, straw potatoes, and egg.",
      sopaLegumesNome: "Sopa de Legumes",
      sopaLegumesDescricao: "Today's soup with fresh seasonal vegetables.",
      kebabPratoNome: "Kebab on Plate",
      kebabPratoDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bitoqueNome: "Bitoque",
      bitoqueDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bifanaNome: "Bifana",
      bifanaDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      specialitiesTitle: "Menu that fits palatte",
      specialitiesSubTitle: "Today's Special",
      grouMenuTitle: "Group Menu", 
      groupMenuDescription: "Discover our group menu, perfect for events and celebrations. A selection of delicious dishes that cater to all tastes.", 
      reservationButton: "Reservation",
    }
  },
  pt: {
    translation: {
      menu: "Menu",
      groupMenu: "Grupos",
      groupMenu1: "Menu de Grupo 1",
      groupMenu2: "Menu de Grupo 2",
      specialities: "Especialidades",
      events: "Eventos",
      reservations: "Reservas",
      menuTakeaway: "Menu & Takeaway",
      footerText: "Casulo Lounge. Todos os direitos reservados.",
      privacyPolicy: "Política de Privacidade",
      legalWarn: "Aviso Legal",
      cookiesPolicy: "Política de Cookies",
      chaseTheNewFlavour: "Siga o novo sabor",
      homePageTitle: "O sabor da elegância",
      homePageDescription: "Lorem Ipsum é simplesmente texto fictício da indústria de impressão e composição tipográfica. Lorem Ipsum tem sido o texto padrão da indústria desde os anos 1500, quando um impressor desconhecido pegou uma bandeja de tipos e os embaralhou para fazer um livro de amostra de tipos.",
      exploreMenu: "Explorar Menu",
      menuTakeawayTitle: "Menu & Takeaway",
      todos: "Todos",
      carne: "Carne",
      peixe: "Peixe",
      vegetariano: "Vegetariano",
      entradas: "Entradas",
      takeaway: "Takeaway",
      bifePortuguesaNome: "Bife à Portuguesa",
      bifePortuguesaDescricao: "Bife de vaca grelhado, com ovo e batatas fritas.",
      bacalhauBrasNome: "Bacalhau à Brás",
      bacalhauBrasDescricao: "Um clássico português com bacalhau desfiado, batata palha e ovo.",
      sopaLegumesNome: "Sopa de Legumes",
      sopaLegumesDescricao: "Sopa do dia com legumes frescos da estação.",
      kebabPratoNome: "Kebab no prato",
      kebabPratoDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bitoqueNome: "Bitoque",
      bitoqueDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      bifanaNome: "Bifana",
      bifanaDescricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      specialitiesTitle: "Menu que se adapta ao seu paladar",
      specialitiesSubTitle: "Especialidades do Dia",
      grouMenuTitle: "Menu de Grupo", 
      groupMenuDescription: "Descubra o nosso menu de grupo, ideal para eventos e celebrações. Uma seleção de pratos deliciosos que agradam a todos os gostos.",
      reservationButton: "Reservar",
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt", // idioma por defeito
    fallbackLng: "pt",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;