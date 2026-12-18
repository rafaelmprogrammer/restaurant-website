//File responsible for website translation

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
      footerText: "Seda Lounge. All Rights reserved.",
      demoBanner: "Portfolio demo: Seda Lounge is a fictional restaurant. Reservations made here are not real.",
      privacyPolicy: "Privacy Policy",
      legalWarn: "Legal Warning",
      cookiesPolicy: "Cookies Policy",
      chaseTheNewFlavour: "Chase the new flavour",
      homePageTitle: "The Key to Fine Dining",
      homePageDescription: "Seasonal Portuguese cooking with a modern touch, in a relaxed lounge in the heart of the city. Come for lunch, stay for a drink, or book a table for a special night.",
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
      kebabPratoDescricao: "Grilled chicken kebab with fries, salad and garlic sauce.",
      bitoqueNome: "Bitoque",
      bitoqueDescricao: "Thin beef steak with a fried egg, rice and fries.",
      bifanaNome: "Bifana",
      bifanaDescricao: "Marinated pork in a fresh bread roll, with mustard on the side.",
      specialitiesTitle: "A menu for every palate",
      specialitiesSubTitle: "House's Special",
      groupMenuTitle: "Group Menu",
      groupMenuDescription: "Planning a birthday, a team lunch or a family gathering? Our group menus include a starter, a main course of your choice, drinks and coffee, for groups of 8 or more. Book at least 48 hours in advance.",
      reservationButton: "Reservation",
      groupMenu1Title: "Tradition Menu · €25 per person",
      groupMenu2Title: "Celebration Menu · €35 per person",
      segundoPrato: "Meat",
      primeiroPrato: "Fish & Vegetarian",
      bebidas: "Drinks",
      eventNotFound: "Event not found",
      eventNotFoundMessage: "The event you are looking for does not exist.",
      titleWarning: "Important Legal Information",
      textCookies: "This website uses cookies to ensure the best browsing experience. By continuing to browse, you agree to our",
      aceptCookies: "Accept",
      rejectCookies: "Reject",
      imageSpecialities: "specialitiesEN",
      descriptionWarning: [
        "This website is provided for informational purposes only. The information and content provided herein does not constitute professional advice of any kind.",
        "• Intellectual Property: All content on this website, including text, images, graphics, logos, icons and code, is the exclusive property of Seda Lounge or its content providers, and is protected by copyright and other intellectual property laws.",
        "• Limitation of Liability: Seda Lounge is not liable for any losses or damages, direct or indirect, resulting from the use or inability to use this website or from reliance on the information contained therein.",
        "• Third-Party Content: This website may contain links to third-party websites. These links are provided for convenience only and do not imply any endorsement or responsibility for the content of those websites. We have no control over the content or privacy practices of third-party websites.",
        "• Changes to Legal Notice: We reserve the right to change this legal notice at any time without prior notice. We recommend that you review this page periodically to stay informed about our policies."
      ],
      //Menu Item
      menu_items: {
        m1: {
          entradas: {
            pao: { title: "Homemade bread with herb butter", tags: "Slow-rise bread | garlic and parsley butter" },
            azeitonas: { title: "Marinated olives", tags: "Galega olives | garlic | oregano" },
            caldo_verde: { title: "Caldo verde soup", tags: "Kale | potato | chouriço slice" },
          },
          primeiro_prato: {
            bacalhau: { title: "Bacalhau à Brás", tags: "Shredded cod | straw potatoes | egg | olives" },
            polvo: { title: "Lagareiro-style octopus", tags: "Roasted octopus | crushed potatoes | olive oil and garlic" },
            risotto: { title: "Mushroom risotto", tags: "Wild mushrooms | parmesan | thyme (vegetarian)" },
          },
          segundo_prato: {
            bife: { title: "Portuguese-style steak", tags: "Beef | garlic and bay leaf sauce | egg | fries" },
            bochechas: { title: "Black pork cheeks", tags: "Braised in red wine | mashed potatoes" },
            frango: { title: "Chargrilled chicken", tags: "Mild piri-piri | mixed salad | fries" },
          },
          bebidas: {
            tinto: { title: "Alentejo red wine", tags: "One bottle for 4 people" },
            verde: { title: "Vinho verde", tags: "One bottle for 4 people" },
            agua: { title: "Water and soft drinks", tags: "One drink per person" },
            cafe: { title: "Coffee", tags: "Espresso or decaf" },
          },
        },
        m2: {
          entradas: {
            queijo: { title: "Azeitão cheese", tags: "Pumpkin jam | toasts" },
            enchidos: { title: "Cured ham and sausage board", tags: "Cured ham | paio | black pork chouriço" },
            salada_polvo: { title: "Octopus salad", tags: "Octopus | red onion | peppers | coriander" },
          },
          primeiro_prato: {
            salmao: { title: "Grilled salmon fillet", tags: "Saffron rice | sautéed vegetables" },
            arroz_marisco: { title: "Seafood rice", tags: "Prawns | clams | mussels | coriander" },
            lasanha: { title: "Vegetable lasagne", tags: "Aubergine | courgette | tomato sauce (vegetarian)" },
          },
          segundo_prato: {
            naco: { title: "Beef steak on the stone", tags: "Pepper sauce | grilled vegetables" },
            cabrito: { title: "Oven-roasted kid goat", tags: "Roast potatoes | sautéed turnip greens" },
            secretos: { title: "Black pork secretos", tags: "Asparagus migas | orange" },
          },
          bebidas: {
            espumante: { title: "Bairrada sparkling wine", tags: "Welcome toast" },
            douro: { title: "Douro red wine", tags: "One bottle for 4 people" },
            sumos: { title: "Fresh juices and water", tags: "One drink per person" },
            cafe_digestivo: { title: "Coffee and digestif", tags: "Espresso | liqueur or brandy" },
          },
        },
      },
      //Events
      events_section: {
        list: {
          "1": { title: "Fado Night", text: "An intimate evening with local fado singers, Portuguese petiscos and wine by the glass. Limited seats." },
          "2": { title: "Sunday Brunch", text: "Eggs, pancakes, fresh juices and bread straight from the oven, from 10am to 1pm." },
          "3": { title: "Alentejo Wine Tasting", text: "Five wines from small producers, paired with cheeses and cured meats." },
          "4": { title: "Christmas Dinner", text: "A special Christmas menu for groups and companies, with cod, turkey and traditional sweets." },
          "5": { title: "New Year's Eve", text: "A five-course dinner, sparkling wine at midnight and live music until late." },
          "6": { title: "Portuguese Cooking Workshop", text: "Learn to make bacalhau à Brás and pastéis de nata with our chef." },
          "7": { title: "Jazz Night", text: "A live jazz trio on the first Friday of every month, with a cocktail menu." },
          "8": { title: "Seafood Festival", text: "For one week: seafood rice, clams Bulhão Pato style and seafood platters to share." },
          "9": { title: "Valentine's Day", text: "A tasting menu for two, with a special dessert and a glass of sparkling wine." },
          "10": { title: "Popular Saints Festival", text: "Grilled sardines, caldo verde and basil pots on the terrace throughout June." },
          "11": { title: "Company Lunch", text: "Group menus with a private room, a projector and an invoice in your company's name." },
          "12": { title: "Birthday Parties", text: "Celebrate with us: a cake of your choice, table decoration and a menu adapted to your group." },
        }
      },

      //Reservation
      guests_count: "{{count}} Guests",
      specific_table_warning: "If you want a specific table in one of our rooms/terraces, you should contact the restaurant.",
      required_field: "Required",
      form_firstName_label: "First Name",
      form_lastName_label: "Last Name",
      form_email_label: "E-mail",
      form_phone_label: "Phone",
      form_firstName_placeholder: "Enter your first name",
      form_lastName_placeholder: "Enter your last name",
      form_phone_placeholder: "912345678",
      prefix_mr: "Mr.",
      prefix_mrs: "Mrs.",
      prefix_mx: "Mx.",
      prefix_other: "Other (specify)",
      make_reservation_button: "Make Reservation",
      required_message: "Please fill in all required fields.",
      daily_limit_reached: "Sorry, the daily reservation limit for this day has been reached.",
      reservation_success: "Your reservation was sent successfully!",
      reservation_error: "An error occurred while sending your reservation. Please try again.",
      network_error: "Could not send the reservation. Check your internet connection.",
      find_us: "Find Us",
      address: "Rua De Baixo Na Rua De Cima, 7005-Xxx",
      opening_hours: "Opening Hours",
      weekday_hours: "Mon - Fri: 10:00 Am - 02:00 Am",
      weekend_hours: "Sat - Sun: 10:00 Am - 03:00 Am",
      invalid_phone_message: "Phone number must have 9 numbers",
      
      //Privacy Policy
      privacy_policy: {
        title: "Privacy Policy",
        sections: {
          section1: {
            title: "Interpretation and Definitions",
            description: [
              "The words of which the initial letter is capitalized have meanings defined under the following conditions. The following definitions shall have the same meaning regardless of whether they appear in singular or in plural.",
              "",
              "Interpretation",
              "For the purposes of this Privacy Policy:",
              "• Company (referred to as \"the Company\", \"We\", \"Us\" or \"Our\") refers to Seda Lounge.",
              "• Cookies are small files placed on Your computer, mobile device or any other device by a website.",
              "• Country refers to: Portugal",
              "• Device means any device that can access the Service such as a computer, a cellphone or a digital tablet.",
              "• Personal Data is any information that relates to an identified or identifiable individual.",
              "• Service refers to the Website.",
              "• Website refers to Seda Lounge, accessible from localhost.",
              "• You means the individual accessing or using the Service, or the company or other legal entity on behalf of which such individual is accessing or using the Service, as applicable."
            ]
          },
          section2: {
            title: "Collecting and Using Your Personal Data",
            description: [
              "• Types of Data Collected",
              "While using Our Service, We may ask You to provide Us with certain personally identifiable information that can be used to contact or identify You. Personally identifiable information may include: email address, first name and last name, phone number, and Usage Data.",
              "",
              "• Usage Data",
              "Usage Data is collected automatically when using the Service. It may include information such as Your Device's IP address, browser type, the pages of our Service that You visit, the time and date of Your visit, the time spent on those pages, and other diagnostic data.",
              "",
              "• Tracking Technologies and Cookies",
              "We use Cookies and similar tracking technologies to track activity on our Service. The technologies we use may include:",
              " - Acceptance Cookies: Identify if users have accepted the use of cookies on the Website.",
              " - Functionality Cookies: Allow us to remember choices You make (e.g., login details or language preference) to provide You with a more personal experience."
            ]
          },
          section3: {
            title: "Use of Your Personal Data",
            description: [
              "The Company may use Your Personal Data for the following purposes:",
              "• To provide and maintain our Service, including to monitor the usage of our Service.",
              "• For the performance of a contract, the development, compliance and undertaking of the purchase contract for products, items or services you have purchased.",
              "• To contact You by email, telephone calls, SMS, or other equivalent forms of electronic communication.",
              "• To provide You with news, special offers and general information about other goods, services and events that we offer.",
              "• To manage Your requests, to attend and manage Your requests to us.",
              "• For other purposes, such as data analysis, identifying usage trends and improving our Service."
            ]
          },
          section4: {
            title: "Retention, Transfer, and Security of Your Data",
            description: [
              "• Retention of Your Personal Data",
              "The Company will retain Your Personal Data only for as long as is necessary for the purposes set out in this Privacy Policy, or to comply with legal obligations.",
              "",
              "• Transfer of Your Personal Data",
              "Your information may be transferred to and maintained on computers located outside of Your jurisdiction, where data protection laws may differ. The Company will take all steps reasonably necessary to ensure that Your data is treated securely.",
              "",
              "• Security of Your Personal Data",
              "The security of Your Personal Data is important to Us, but remember that no method of transmission over the Internet is 100% secure. While We strive to use commercially acceptable means to protect Your Personal Data, We cannot guarantee its absolute security."
            ]
          },
          section5: {
            title: "Your Rights and Data Disclosure",
            description: [
              "• Deleting Your Personal Data",
              "You have the right to request the deletion of Your Personal Data that we have collected. You may contact us to request access, correction, or deletion of any personal information you have provided.",
              "",
              "• Disclosure of Your Personal Data",
              " - Law Enforcement: We may be required to disclose Your Personal Data if required by law or in response to valid requests by public authorities.",
              " - Other Legal Requirements: We may disclose Your Personal Data if we believe in good faith that such action is necessary to comply with a legal obligation, protect the rights of the Company, protect the personal safety of users, etc."
            ]
          },
          section6: {
            title: "Children's Privacy, Links, and Changes",
            description: [
              "• Children's Privacy",
              "Our Service does not address anyone under the age of 16. We do not knowingly collect personally identifiable information from anyone under the age of 13. If You are a parent or guardian and are aware that Your child has provided us with Personal Data, please contact us.",
              "",
              "• Links to Other Websites",
              "Our Service may contain links to other websites. If You click on a third party link, you will be directed to that third party's site. We strongly advise You to review the Privacy Policy of every site you visit.",
              "",
              "• Changes to this Privacy Policy",
              "We may update our Privacy Policy from time to time. We will notify You of any changes by posting the new Privacy Policy on this page and updating the 'Last updated' date at the top of the page."
            ]
          },
          section7: {
            title: "Contact Us",
            description: [
              "If you have any questions about this Privacy Policy, you can contact us:",
              "• By email: reservas@sedalounge.example",
              "• By phone number: 999999999"
            ]
          }
        }
      },
      
      //Cookies Policy
      cookies_policy: {
        title: "Cookies Policy",
        sections: {
          section1: {
            title: "What are Cookies?",
            description: [
              "Cookies are small text files stored on your device when you visit a website. They are widely used to make websites work efficiently and provide a better browsing experience."
            ]
          },
          section2: {
            title: "How We Use Cookies",
            description: [
              "We use cookies for various purposes:",
              "• Essential Cookies: Necessary for the website to function properly.",
              "• Performance Cookies: Collect information on how you use our website (e.g., pages you visit, loading times) to help us improve performance.",
              "• Functionality Cookies: Used to remember your preferences (e.g., language, font size) to provide a more personalized experience.",
              "• Advertising Cookies: Used to deliver relevant advertisements to you.",
            ]
          },
          section3: {
            title: "Your Choices Regarding Cookies",
            description: [
              "You can manage your cookie preferences through your browser settings. Most browsers allow you to:",
              "• View the cookies stored on your device and delete them individually.",
              "• Block third-party cookies.",
              "• Block cookies from specific websites.",
              "• Block all cookies from being stored.",
              "Please note that disabling cookies may affect the functionality of our website.",
            ]
          },
          section4: {
            title: "Changes to this Cookies Policy",
            description: [
              "We may update our Cookies Policy from time to time. We will notify you of any changes by posting the new policy on this page. We advise you to review this policy periodically.",
            ]
          },
          section5: {
            title: "Contact Us",
            description: [
              "If you have any questions about this Cookies Policy, you can contact us:",
              "• By email: reservas@sedalounge.example",
              "• By phone number: 999999999",
            ]
          },
        }
      }
    },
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
      footerText: "Seda Lounge. Todos os direitos reservados.",
      demoBanner: "Demonstração de portfólio: o Seda Lounge é um restaurante fictício. As reservas feitas aqui não são reais.",
      privacyPolicy: "Política de Privacidade",
      legalWarn: "Aviso Legal",
      cookiesPolicy: "Política de Cookies",
      chaseTheNewFlavour: "Siga o novo sabor",
      homePageTitle: "O sabor da elegância",
      homePageDescription: "Cozinha portuguesa de época com um toque moderno, num lounge descontraído no centro da cidade. Venha almoçar, fique para um copo ou reserve mesa para uma noite especial.",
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
      kebabPratoDescricao: "Kebab de frango grelhado com batata frita, salada e molho de alho.",
      bitoqueNome: "Bitoque",
      bitoqueDescricao: "Bife fino de vaca com ovo estrelado, arroz e batata frita.",
      bifanaNome: "Bifana",
      bifanaDescricao: "Carne de porco marinada em pão fresco, com mostarda à parte.",
      specialitiesTitle: "Um menu para todos os paladares",
      specialitiesSubTitle: "Especialidades da Casa",
      groupMenuTitle: "Menu de Grupo",
      groupMenuDescription: "Vai organizar um aniversário, um almoço de equipa ou um encontro de família? Os nossos menus de grupo incluem entrada, prato principal à escolha, bebidas e café, para grupos a partir de 8 pessoas. Reserve com pelo menos 48 horas de antecedência.",
      reservationButton: "Reservar",
      groupMenu1Title: "Menu Tradição · 25 € por pessoa",
      groupMenu2Title: "Menu Celebração · 35 € por pessoa",
      segundoPrato: "Carne",
      primeiroPrato: "Peixe e Vegetariano",
      bebidas: "Bebidas",
      eventNotFound: "Evento não encontrado",
      eventNotFoundMessage: "O evento que procura não existe.",
      titleWarning: "Informação Legal Importante",
      textCookies: "Este site utiliza cookies para garantir a melhor experiência de navegação. Ao continuar a navegar, você concorda com a nossa",
      aceptCookies: "Aceitar",
      rejectCookies: "Rejeitar",
      imageSpecialities: "specialitiesPT",
      descriptionWarning: [
        "Este website é fornecido apenas para fins informativos. As informações e os conteúdos aqui disponibilizados não constituem aconselhamento profissional de qualquer tipo.",
        "• Propriedade Intelectual: Todo o conteúdo presente neste website, incluindo textos, imagens, gráficos, logotipos, ícones e código, é propriedade exclusiva do Seda Lounge ou dos seus fornecedores de conteúdo, e está protegido por leis de direitos de autor e outras leis de propriedade intelectual.",
        "• Limitação de Responsabilidade: O Seda Lounge não se responsabiliza por quaisquer perdas ou danos, diretos ou indiretos, resultantes do uso ou da incapacidade de usar este website ou da confiança na informação nele contida.",
        "• Conteúdo de Terceiros: Este website pode conter links para sites de terceiros. Estes links são fornecidos apenas para conveniência e não implicam qualquer endosso ou responsabilidade pelo conteúdo desses sites. Não temos controlo sobre o conteúdo ou as práticas de privacidade de sites de terceiros.",
        "• Alterações ao Aviso Legal: Reservamo-nos o direito de alterar este aviso legal a qualquer momento, sem aviso prévio. Recomendamos que reveja esta página periodicamente para se manter informado sobre as nossas políticas."
      ],
      //Menu Item
      menu_items: {
        m1: {
          entradas: {
            pao: { title: "Pão caseiro com manteiga de ervas", tags: "Pão de fermentação lenta | manteiga de alho e salsa" },
            azeitonas: { title: "Azeitonas temperadas", tags: "Azeitonas galegas | alho | orégãos" },
            caldo_verde: { title: "Caldo verde", tags: "Couve | batata | rodela de chouriço" },
          },
          primeiro_prato: {
            bacalhau: { title: "Bacalhau à Brás", tags: "Bacalhau desfiado | batata palha | ovo | azeitonas" },
            polvo: { title: "Polvo à lagareiro", tags: "Polvo assado | batata a murro | azeite e alho" },
            risotto: { title: "Risotto de cogumelos", tags: "Cogumelos silvestres | parmesão | tomilho (vegetariano)" },
          },
          segundo_prato: {
            bife: { title: "Bife à portuguesa", tags: "Novilho | molho de alho e louro | ovo | batata frita" },
            bochechas: { title: "Bochechas de porco preto", tags: "Estufadas em vinho tinto | puré de batata" },
            frango: { title: "Frango no churrasco", tags: "Piri-piri suave | salada mista | batata frita" },
          },
          bebidas: {
            tinto: { title: "Vinho tinto do Alentejo", tags: "Garrafa para 4 pessoas" },
            verde: { title: "Vinho verde", tags: "Garrafa para 4 pessoas" },
            agua: { title: "Água e refrigerantes", tags: "Uma bebida por pessoa" },
            cafe: { title: "Café", tags: "Expresso ou descafeinado" },
          },
        },
        m2: {
          entradas: {
            queijo: { title: "Queijo de Azeitão", tags: "Compota de abóbora | tostas" },
            enchidos: { title: "Tábua de presunto e enchidos", tags: "Presunto | paio | chouriço de porco preto" },
            salada_polvo: { title: "Salada de polvo", tags: "Polvo | cebola roxa | pimentos | coentros" },
          },
          primeiro_prato: {
            salmao: { title: "Lombo de salmão grelhado", tags: "Arroz de açafrão | legumes salteados" },
            arroz_marisco: { title: "Arroz de marisco", tags: "Camarão | amêijoa | mexilhão | coentros" },
            lasanha: { title: "Lasanha de legumes", tags: "Beringela | curgete | molho de tomate (vegetariano)" },
          },
          segundo_prato: {
            naco: { title: "Naco de novilho", tags: "Na pedra | molho de pimenta | legumes grelhados" },
            cabrito: { title: "Cabrito assado no forno", tags: "Batata assada | grelos salteados" },
            secretos: { title: "Secretos de porco preto", tags: "Migas de espargos | laranja" },
          },
          bebidas: {
            espumante: { title: "Espumante da Bairrada", tags: "Brinde de boas-vindas" },
            douro: { title: "Vinho tinto do Douro", tags: "Garrafa para 4 pessoas" },
            sumos: { title: "Sumos naturais e água", tags: "Uma bebida por pessoa" },
            cafe_digestivo: { title: "Café e digestivo", tags: "Expresso | licor ou aguardente" },
          },
        },
      },
      //Events
      events_section: {
        list: {
          "1": { title: "Noite de Fado", text: "Uma noite intimista com fadistas da região, petiscos portugueses e vinho a copo. Lugares limitados." },
          "2": { title: "Brunch de Domingo", text: "Ovos, panquecas, sumos naturais e pão acabado de sair do forno, das 10h às 13h." },
          "3": { title: "Prova de Vinhos do Alentejo", text: "Cinco vinhos de pequenos produtores, harmonizados com queijos e enchidos." },
          "4": { title: "Jantar de Natal", text: "Menu especial de Natal para grupos e empresas, com bacalhau, peru e doces tradicionais." },
          "5": { title: "Passagem de Ano", text: "Jantar de cinco pratos, espumante à meia-noite e música ao vivo até de madrugada." },
          "6": { title: "Workshop de Cozinha Portuguesa", text: "Aprenda a fazer bacalhau à Brás e pastéis de nata com o nosso chef." },
          "7": { title: "Noite de Jazz", text: "Trio de jazz ao vivo todas as primeiras sextas-feiras do mês, com carta de cocktails." },
          "8": { title: "Festival do Marisco", text: "Durante uma semana, arroz de marisco, amêijoas à Bulhão Pato e mariscada para partilhar." },
          "9": { title: "Dia dos Namorados", text: "Menu de degustação para dois, com sobremesa especial e um copo de espumante." },
          "10": { title: "Santos Populares", text: "Sardinhas assadas, caldo verde e manjericos na esplanada, durante o mês de junho." },
          "11": { title: "Almoço de Empresa", text: "Menus de grupo com sala reservada, projetor e fatura com NIF da empresa." },
          "12": { title: "Aniversários", text: "Festeje connosco: bolo à escolha, decoração da mesa e menu adaptado ao grupo." },
        }
      },

      //Reservations
      guests_count: "{{count}} Pess.",
      specific_table_warning: "Caso pretenda uma mesa específica em alguma das nossas salas/esplanada deve contactar o restaurante.",
      required_field: "Obrigatório",
      form_firstName_label: "Nome próprio",
      form_lastName_label: "Apelido",
      form_email_label: "E-mail",
      form_phone_label: "Telefone",
      form_firstName_placeholder: "Introduza o seu nome próprio",
      form_lastName_placeholder: "Introduza o seu apelido",
      form_phone_placeholder: "912345678",
      prefix_mr: "Sr.",
      prefix_mrs: "Sra.",
      prefix_mx: "Sx.",
      prefix_other: "Outro (especifique)",
      make_reservation_button: "Fazer Reserva",
      required_message: "Por favor, preencha todos os campos obrigatórios.",
      daily_limit_reached: "Desculpe, o limite diário de reservas para este dia foi atingido.",
      reservation_success: "A sua reserva foi enviada com sucesso!",
      reservation_error: "Ocorreu um erro ao enviar a sua reserva. Por favor, tente novamente.",
      network_error: "Não foi possível enviar a reserva. Verifique a sua ligação à internet.",
      find_us: "Onde Estamos",
      address: "Rua De Baixo Na Rua De Cima, 7005-Xxx",
      opening_hours: "Horário de Funcionamento",
      weekday_hours: "Seg - Sex: 10:00 - 02:00",
      weekend_hours: "Sáb - Dom: 10:00 - 03:00",
      invalid_phone_message: "O número de telefone deve ter 9 números",


      //Privacy Policy
      privacy_policy: {
        title: "Política de Privacidade",
        sections: {
          section1: {
            title: "Interpretação e Definições",
            description: [
              "As palavras cuja letra inicial é maiúscula têm significados definidos nas seguintes condições. As seguintes definições devem ter o mesmo significado, independentemente de aparecerem no singular ou no plural.",
              "",
              "Interpretação",
              "Para efeitos desta Política de Privacidade:",
              "• Empresa: (referida como \"a Empresa\", \"Nós\", \"Nosso\") refere-se a Seda Lounge.",
              "• Cookies: são pequenos ficheiros que são colocados no seu computador, dispositivo móvel ou qualquer outro dispositivo por um website.",
              "• País: refere-se a: Portugal",
              "• Dispositivo: significa qualquer dispositivo que possa aceder ao Serviço, como um computador, um telemóvel ou um tablet digital.",
              "• Dados Pessoais: é qualquer informação que se relaciona com um indivíduo identificado ou identificável.",
              "• Serviço: refere-se ao Website.",
              "• Website: refere-se a Seda Lounge, acessível a partir de localhost.",
              "• Você: significa o indivíduo que acede ou usa o Serviço, ou a empresa ou outra entidade legal em nome da qual essa pessoa está a aceder ou usar o Serviço, conforme aplicável.",
            ]
          },
          section2: {
            title: "Recolha e Utilização dos Seus Dados Pessoais",
            description: [
              "• Tipos de Dados Recolhidos",
              "Durante a utilização do nosso Serviço, podemos pedir que nos forneça certas informações pessoalmente identificáveis que podem ser usadas para o contactar ou identificar. A informação pessoalmente identificável pode incluir: endereço de email, nome e apelido, número de telefone e Dados de Utilização.",
              "",
              "• Dados de Utilização",
              "Os Dados de Utilização são recolhidos automaticamente ao usar o Serviço. Podem incluir informações como o endereço IP do seu Dispositivo, tipo de navegador, as páginas do nosso Serviço que visita, a hora e a data da sua visita, o tempo gasto nessas páginas e outros dados de diagnóstico.",
              "",
              "• Tecnologias de Rastreio e Cookies",
              "Usamos Cookies e tecnologias de rastreio semelhantes para monitorizar a atividade no nosso Serviço. As tecnologias que usamos podem incluir:",
              "  - Cookies de Aceitação: Identificam se os utilizadores aceitaram a utilização de cookies no Website.",
              "  - Cookies de Funcionalidade: Permitem-nos lembrar as suas escolhas (por exemplo, detalhes de login ou preferência de idioma) para lhe proporcionar uma experiência mais pessoal.",
            ]
          },
          section3: {
            title: "Uso dos Seus Dados Pessoais",
            description: [
              "A Empresa pode usar os seus Dados Pessoais para os seguintes propósitos:",
              "• Para fornecer e manter o nosso Serviço, incluindo monitorizar a sua utilização.",
              "• Para o desempenho de um contrato, o desenvolvimento, cumprimento e execução do contrato de compra dos produtos, itens ou serviços que adquiriu.",
              "• Para o contactar, por email, chamadas telefónicas, SMS, ou outras formas equivalentes de comunicação eletrónica.",
              "• Para lhe fornecer notícias, ofertas especiais e informações gerais sobre outros bens, serviços e eventos que oferecemos.",
              "• Para gerir os seus pedidos, para atender e gerir os seus pedidos a nós.",
              "• Para outros fins, como análise de dados, identificação de tendências de uso e melhoria do nosso Serviço.",
            ]
          },
          section4: {
            title: "Retenção, Transferência e Segurança dos Seus Dados",
            description: [
              "• Retenção dos Seus Dados Pessoais",
              "A Empresa reterá os seus Dados Pessoais apenas pelo tempo que for necessário para os fins definidos nesta Política de Privacidade, ou para cumprir obrigações legais.",
              "",
              "• Transferência dos Seus Dados Pessoais",
              "As suas informações podem ser transferidas e mantidas em computadores localizados fora da sua jurisdição, onde as leis de proteção de dados podem ser diferentes. A Empresa tomará todas as medidas razoavelmente necessárias para garantir que os seus dados sejam tratados de forma segura.",
              "",
              "• Segurança dos Seus Dados Pessoais",
              "A segurança dos seus Dados Pessoais é importante para nós, mas lembre-se que nenhum método de transmissão pela Internet é 100% seguro. Embora nos esforcemos para usar meios comercialmente aceitáveis para proteger os seus Dados Pessoais, não podemos garantir a sua segurança absoluta.",
            ]
          },
          section5: {
            title: "Os Seus Direitos e Divulgação de Dados",
            description: [
              "• Eliminar os Seus Dados Pessoais",
              "Tem o direito de solicitar a eliminação ou que o ajudemos a eliminar os Dados Pessoais que recolhemos sobre si. Pode contactar-nos para solicitar acesso, correção ou eliminação de qualquer informação pessoal que nos tenha fornecido.",
              "",
              "• Divulgação dos Seus Dados Pessoais",
              "  - Aplicação da Lei: Podemos ser obrigados a divulgar os seus Dados Pessoais se exigido por lei ou em resposta a pedidos válidos de autoridades públicas.",
              "  - Outros Requisitos Legais: Podemos divulgar os seus Dados Pessoais se acreditarmos de boa-fé que tal ação é necessária para cumprir uma obrigação legal, proteger os direitos da Empresa, proteger a segurança pessoal dos utilizadores, etc.",
            ]
          },
          section6: {
            title: "Privacidade de Crianças, Links e Alterações",
            description: [
              "• Privacidade de Crianças",
              "O nosso Serviço não se destina a ninguém com idade inferior a 16 anos. Não recolhemos intencionalmente informações de identificação pessoal de ninguém com idade inferior a 13 anos. Se for pai ou tutor e souber que o seu filho nos forneceu Dados Pessoais, por favor contacte-nos.",
              "",
              "• Links para Outros Websites",
              "O nosso Serviço pode conter links para outros websites. Se clicar num link de terceiros, será direcionado para o site desse terceiro. Aconselhamos vivamente que reveja a Política de Privacidade de cada site que visita.",
              "",
              "• Alterações a esta Política de Privacidade",
              "Podemos atualizar a nossa Política de Privacidade periodicamente. Iremos notificá-lo de quaisquer alterações, publicando a nova Política de Privacidade nesta página e atualizando a data de \"Última atualização\" no topo da página.",
            ]
          },
          section7: {
            title: "Contactos",
            description: [
              "Se tiver alguma dúvida sobre esta Política de Privacidade, pode contactar-nos:",
              "• Por email: reservas@sedalounge.example",
              "• Por número de telefone: 999999999",
            ]
          }
        }
      },

      //Cookies Policy
      cookies_policy: {
        sections: {
          section1: {
            title: "O que são Cookies?",
            description: [
              "Cookies são pequenos ficheiros de texto armazenados no seu dispositivo (computador, tablet ou telemóvel) quando visita um website. Estes ficheiros contêm informações que são enviadas de volta para o website em visitas subsequentes, permitindo que ele reconheça o seu dispositivo e lembre-se das suas preferências e ações."
            ]
      },
      section2: {
        title: "Como Usamos Cookies",
        description:[
          "Utilizamos cookies para melhorar a sua experiência de navegação e para analisar o desempenho do nosso website. Abaixo, detalhamos os tipos de cookies que podemos usar e as suas finalidades:",
            "• Cookies Essenciais: São estritamente necessários para o funcionamento básico e a segurança do website. Permitem funcionalidades como a navegação entre páginas, o acesso a áreas seguras, e a gestão do carrinho de compras. Sem estes cookies, o website não funcionaria corretamente.",
            "• Cookies de Desempenho e Análise: Estes cookies recolhem informações de forma anónima sobre a forma como os visitantes utilizam o nosso website. Por exemplo, identificam as páginas mais visitadas, a duração da visita e se ocorrem erros. Ajudam-nos a entender e a melhorar o desempenho e o design do website.",
            "• Cookies de Funcionalidade: Usados para memorizar as suas preferências e escolhas, como o nome de utilizador, idioma ou região. Isso permite-nos proporcionar-lhe uma experiência mais personalizada e conveniente.",
            "• Cookies de Publicidade: Estes cookies são utilizados para apresentar anúncios que sejam mais relevantes para si e para os seus interesses, com base na sua atividade de navegação. Também ajudam a limitar a frequência com que vê um anúncio e a medir a eficácia das campanhas de publicidade.",
            "• Cookies de Terceiros: O nosso website pode integrar serviços de terceiros (como Google Analytics, redes sociais ou fornecedores de publicidade) que utilizam os seus próprios cookies. Não temos controlo sobre estes cookies. Aconselhamos a consultar as políticas de privacidade desses terceiros para obter mais informações."
          ]
        },
        section3: {
          title: "As Suas Escolhas Relativamente a Cookies",
          description: [
            "Pode gerir as suas preferências de cookies a qualquer momento através das definições do seu navegador. A maioria dos navegadores permite-lhe:",
            "• Ver e apagar os cookies armazenados no seu dispositivo.",
            "• Bloquear a aceitação de todos ou de certos tipos de cookies.",
            "• Ser notificado quando um cookie é colocado no seu dispositivo.",
            "Por favor, tenha em atenção que a desativação de cookies pode afetar a funcionalidade e o desempenho de algumas partes do nosso website."
          ]
        },
        section4: {
          title: "Alterações a esta Política de Cookies",
          description: [
            "Poderemos atualizar a nossa Política de Cookies periodicamente para refletir mudanças na nossa prática ou por razões operacionais, legais ou regulamentares. Iremos notificá-lo de quaisquer alterações significativas publicando a nova política nesta página. Aconselhamos a rever esta política periodicamente para se manter informado.",
          ]
        },
        section5: {
          title: "Contactos",
          description: [
            "Se tiver alguma dúvida ou questão sobre esta Política de Cookies, por favor, não hesite em contactar-nos:",
            "• Por email: reservas@sedalounge.example",
            "• Por telefone: 999999999",
          ]
        },
        }
      }
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "pt",
    fallbackLng: "pt",
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;