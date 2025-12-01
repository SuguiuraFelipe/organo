import { Livros } from "./componentes/livro/livro.interface";

export const livros: Livros[] = [
  // ------------------------
  // BIOGRAFIA
  // ------------------------
  {
    titulo: 'Greenlights',
    autoria: 'Matthew McConaughey',
    genero: { id: 'biografia', value: 'Biografia', livros: [] },
    favorito: false,
    imagem: 'https://static.fnac-static.com/multimedia/Images/PT/NR/69/7b/63/6519657/1507-1.jpg'
  },
  {
    titulo: 'Becoming',
    autoria: 'Michelle Obama',
    genero: { id: 'biografia', value: 'Biografia', livros: [] },
    favorito: false,
    imagem: 'https://m.media-amazon.com/images/I/81eB+7+CkUL.jpg'
  },
  {
    titulo: 'Steve Jobs',
    autoria: 'Walter Isaacson',
    genero: { id: 'biografia', value: 'Biografia', livros: [] },
    favorito: true,
    imagem: 'data:image/jpeg;base64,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'
  },

  // ------------------------
  // HISTÓRIA
  // ------------------------
  {
    titulo: 'Sapiens',
    autoria: 'Yuval Noah Harari',
    genero: { id: 'historia', value: 'História', livros: [] },
    favorito: true,
    imagem: 'https://m.media-amazon.com/images/I/713jIoMO3UL.jpg'
  },
  {
    titulo: 'Homo Deus',
    autoria: 'Yuval Noah Harari',
    genero: { id: 'historia', value: 'História', livros: [] },
    favorito: false,
    imagem: 'https://img.bertrand.pt/images/homo-deus-yuval-noah-harari/NDV8MTkxNzQ5NDl8MTQ5NTk1MTN8MTU5MDYyNjA2MDAwMHx3ZWJw/250x'
  },
  {
    titulo: 'Uma Breve História do Mundo',
    autoria: 'Geoffrey Blainey',
    genero: { id: 'historia', value: 'História', livros: [] },
    favorito: false,
    imagem: 'https://almadoslivros.pt/cdn/shop/files/uma-breve-historia-do-mundo-783113_2048x.jpg?v=1722521805'
  },

  // ------------------------
  // DESENVOLVIMENTO PESSOAL
  // ------------------------
  {
    titulo: 'Atomic Habits',
    autoria: 'James Clear',
    genero: { id: 'desenvolvimento', value: 'Desenvolvimento Pessoal', livros: [] },
    favorito: false,
    imagem: 'https://img.bertrand.pt/images/atomic-habits-james-clear/NDV8MjE4NjU0MTh8MTc3MjA1MzF8MTc1ODU2MDQ5NDAwMA==/500x'
  },
  {
    titulo: 'Mindset',
    autoria: 'Carol S. Dweck',
    genero: { id: 'desenvolvimento', value: 'Desenvolvimento Pessoal', livros: [] },
    favorito: false,
    imagem: 'https://img.travessa.pt/livro/GR/db/db930d9b-4151-4be6-add2-53af32b116c6.jpg'
  },
  {
    titulo: 'O Poder do Hábito',
    autoria: 'Charles Duhigg',
    genero: { id: 'desenvolvimento', value: 'Desenvolvimento Pessoal', livros: [] },
    favorito: true,
    imagem: 'https://images.dlivros.org/Charles-Duhigg/poder-ha-bito-charles-duhigg_large.webp'
  },

  // ------------------------
  // SUSPENSE
  // ------------------------
  {
    titulo: 'A Garota do Lago',
    autoria: 'Charlie Donlea',
    genero: { id: 'suspense', value: 'Suspense', livros: [] },
    favorito: false,
    imagem: 'https://img.wook.pt/images/a-garota-do-lago-charlie-donlea/MXwyODM4MTY0NnwyNDc0NDkwNnwxNjg5MDAxOTc4MDAw/500x'
  },
  {
    titulo: 'O Silêncio dos Inocentes',
    autoria: 'Thomas Harris',
    genero: { id: 'suspense', value: 'Suspense', livros: [] },
    favorito: true,
    imagem: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdkOWxI6F_VfxBO8GobBFrnrshRWl6ThzF5w&s'
  },
  {
    titulo: 'A Paciente Silenciosa',
    autoria: 'Alex Michaelides',
    genero: { id: 'suspense', value: 'Suspense', livros: [] },
    favorito: false,
    imagem: 'https://images.dlivros.org/Alex-Michaelides/paciente-silenciosa-alex-michaelides_large.webp'
  },

  // ------------------------
  // FICÇÃO
  // ------------------------
  {
    titulo: '1984',
    autoria: 'George Orwell',
    genero: { id: 'ficcao', value: 'Ficção', livros: [] },
    favorito: true,
    imagem: 'https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg'
  },
  {
    titulo: 'O Senhor dos Anéis: A Sociedade do Anel',
    autoria: 'J.R.R. Tolkien',
    genero: { id: 'ficcao', value: 'Ficção', livros: [] },
    favorito: false,
    imagem: 'https://m.media-amazon.com/images/I/81hCVEC0ExL._UF1000,1000_QL80_.jpg'
  },
  {
    titulo: 'Duna',
    autoria: 'Frank Herbert',
    genero: { id: 'ficcao', value: 'Ficção', livros: [] },
    favorito: false,
    imagem: 'https://m.media-amazon.com/images/I/817WfcVZakL._UF1000,1000_QL80_.jpg'
  }
];
