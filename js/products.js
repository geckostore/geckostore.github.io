/* Catálogo da Gecko Store
   Para adicionar ou editar uma peça, copie um bloco { ... } e troque os dados.
   cat: camisetas | social | calcados | calcas
   price: número, ou null quando o preço é combinado pelo WhatsApp
   colors (opcional): lista de cores, cada uma com nome, hex e foto */
window.GECKO_PRODUCTS = [
  {
    code: 'GK-01',
    name: 'Oversized Malhão Suedine — Flames',
    cat: 'camisetas',
    price: 80,
    img: 'assets/img/oversized-flames.jpg',
    details: ['Malhão suedine', 'Modelagem oversized', 'Tamanhos P ao GG', 'Gola reforçada', 'Verde, preta e off-white']
  },
  {
    code: 'GK-02',
    name: 'Oversized Malhão Suedine — Jump',
    cat: 'camisetas',
    price: 80,
    img: 'assets/img/oversized-jump.jpg',
    details: ['Malhão suedine', 'Modelagem oversized', 'Tamanhos P ao GG', 'Gola reforçada', 'Off-white e preta']
  },
  {
    code: 'GK-03',
    name: 'Camiseta Dri-fit',
    cat: 'camisetas',
    price: 40,
    img: 'assets/img/dryfit.jpg',
    details: ['Tecido dri-fit', 'Tamanhos P ao GG', 'Várias cores']
  },
  {
    code: 'GK-04',
    name: 'Camisa Social — Escura',
    cat: 'social',
    price: 100,
    img: 'assets/img/social-preta.jpg',
    details: ['Manga longa', 'Tamanhos do 1 ao 7']
  },
  {
    code: 'GK-05',
    name: 'Camisa Social — Branca',
    cat: 'social',
    price: 100,
    img: 'assets/img/social-branca.jpg',
    details: ['Manga longa', 'Tamanhos do 1 ao 7']
  },
  {
    code: 'GK-06',
    name: 'Tênis — modelos low, botinha e cano médio',
    cat: 'calcados',
    price: 150,
    img: 'assets/img/tenis.jpg',
    details: ['Vários modelos', 'Forro e cadarço de primeira linha', 'Consulte a numeração']
  },
  {
    code: 'GK-07',
    name: 'Chinelo Slide',
    cat: 'calcados',
    price: 40,
    img: 'assets/img/slide.jpg',
    details: ['Numeração do 38 ao 43']
  },
  {
    code: 'GK-08',
    name: 'Calça Jeans Jogador Premium',
    cat: 'calcas',
    price: 150,
    img: 'assets/img/jeans.jpg',
    details: ['Padrão shopping', 'Numeração do 36 ao 48']
  },
  {
    code: 'GK-09',
    name: 'Calça Alfaiataria',
    cat: 'calcas',
    price: null, // sem preço no post: o botão pede o valor pelo Zap
    img: 'assets/img/calca-alfaiataria-bege.jpg',
    colors: [
      { name: 'Bege', hex: '#cfc8b8', img: 'assets/img/calca-alfaiataria-bege.jpg' },
      { name: 'Azul-marinho', hex: '#1f2d55', img: 'assets/img/calca-alfaiataria-marinho.jpg' },
      { name: 'Preta', hex: '#1a1d1f', img: 'assets/img/calca-alfaiataria-preta.jpg' },
      { name: 'Cinza', hex: '#6d6f70', img: 'assets/img/calca-alfaiataria-cinza.jpg' }
    ],
    details: ['Alta qualidade', 'Numeração do 38 ao 48', 'Todas as cores disponíveis']
  },
  {
    code: 'GK-10',
    name: 'Camiseta Ogochi',
    cat: 'camisetas',
    price: null,
    img: 'assets/img/ogochi-cafe.jpg',
    colors: [
      { name: 'Café', hex: '#6e5a52', img: 'assets/img/ogochi-cafe.jpg' },
      { name: 'Chumbo', hex: '#3b3d42', img: 'assets/img/ogochi-chumbo.jpg' },
      { name: 'Verde', hex: '#3f7d5a', img: 'assets/img/ogochi-verde.jpg' }
    ],
    details: ['Linha Ogochi', 'Peças de altíssima qualidade', 'Consulte tamanhos e cores']
  }
];
