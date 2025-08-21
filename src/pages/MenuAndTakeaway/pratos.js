import bifeImagem from '../../assets/gallery01.png';
import bacalhauImagem from '../../assets/gallery02.png';
import sopaImagem from '../../assets/gallery03.png';
import kebabImagem from '../../assets/gallery04.png';



export const pratos = [
  {
    id: 1,
    nome: "Bife à Portuguesa",
    descricao: "Bife de vaca grelhado, com ovo e batatas fritas.",
    imagem: bifeImagem,
    categorias: ["carne", "takeaway"],
    nomeKey: "bifePortuguesaNome",
    descricaoKey: "bifePortuguesaDescricao"
  },
  {
    id: 2,
    nome: "Bacalhau à Brás",
    descricao: "Um clássico português com bacalhau desfiado, batata palha e ovo.",
    imagem: bacalhauImagem,
    categorias: ["peixe", "takeaway"],
    nomeKey: "bacalhauBrasNome",
    descricaoKey: "bacalhauBrasDescricao"
  },
  {
    id: 3,
    nome: "Sopa de Legumes",
    descricao: "Sopa do dia com legumes frescos da estação.",
    imagem: sopaImagem,
    categorias: ["vegetariano", "entradas"],
    nomeKey: "sopaLegumesNome",
    descricaoKey: "sopaLegumesDescricao"
  },
   {
    id: 4,
    nome: "Kebab no prato",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: kebabImagem,
    categorias: ["carne", "takeaway"],
    nomeKey: "kebabPratoNome",
    descricaoKey: "kebabPratoDescricao"
  },

  {
    id: 5,
    nome: "Bitoque",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: sopaImagem,
    categorias: ["carne", "takeaway"],
    nomeKey: "bitoqueNome",
    descricaoKey: "bitoqueDescricao"
  },

  {
    id: 6,
    nome: "Bifana",
    descricao: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    imagem: bifeImagem,
    categorias: ["carne", "takeaway"],
    nomeKey: "bifanaNome",
    descricaoKey: "bifanaDescricao"
  },
  
];

export default pratos;