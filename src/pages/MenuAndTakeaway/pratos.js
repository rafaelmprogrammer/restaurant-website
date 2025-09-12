//Importing images 
import images from "../../constants/images";



export const pratos = [
  {
    id: 1,
    nome: "Bife à Portuguesa",
    descricao: "Bife de vaca grelhado, com ovo e batatas fritas.",
    imagem: images.gallery03,
    categorias: ["carne", "takeaway"],
    nomeKey: "bifePortuguesaNome",
    descricaoKey: "bifePortuguesaDescricao"
  },
  {
    id: 2,
    nome: "Bacalhau à Brás",
    descricao: "Um clássico português com bacalhau desfiado, batata palha e ovo.",
    imagem: images.gallery02,
    categorias: ["peixe", "takeaway"],
    nomeKey: "bacalhauBrasNome",
    descricaoKey: "bacalhauBrasDescricao"
  },
  {
    id: 3,
    nome: "Sopa de Legumes",
    descricao: "Sopa do dia com legumes frescos da estação.",
    imagem: images.gallery01,
    categorias: ["vegetariano", "entradas"],
    nomeKey: "sopaLegumesNome",
    descricaoKey: "sopaLegumesDescricao"
  },
   {
    id: 4,
    nome: "Kebab no prato",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: images.gallery04,
    categorias: ["carne", "takeaway"],
    nomeKey: "kebabPratoNome",
    descricaoKey: "kebabPratoDescricao"
  },

  {
    id: 5,
    nome: "Bitoque",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: images.gallery05,
    categorias: ["carne", "takeaway"],
    nomeKey: "bitoqueNome",
    descricaoKey: "bitoqueDescricao"
  },

  {
    id: 6,
    nome: "Bifana",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: images.gallery06,
    categorias: ["carne", "takeaway"],
    nomeKey: "bifanaNome",
    descricaoKey: "bifanaDescricao"
  },
  
];

export default pratos;