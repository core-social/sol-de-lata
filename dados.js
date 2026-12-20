const produtos = [
  ["Pilsen do Cais","Cervejas","Lager leve · 350 ml","9,00","copo-campanha.jpg"],
  ["Tônica do Farol","Sem álcool","Limão, alecrim e gelo · 400 ml","12,00","bebidas.jpg"],
  ["Espeto do Poente","Comidas","Queijo coalho com melaço","16,00","brasa.jpg"],
  ["Trigo de Verão","Cervejas","Cerveja de trigo · 500 ml","18,00","copo-campanha.jpg"],
  ["Água de Brisa","Sem álcool","Água de coco com hortelã · 300 ml","8,00","bebidas.jpg"],
  ["Milho Dourado","Comidas","Na brasa com manteiga de ervas","13,00","brasa.jpg"]
].map(([nome,categoria,descricao,preco,foto])=>({nome,categoria,descricao,preco,foto,disponibilidade:"Menu ilustrativo"}));
const eventos = [{ nome:"Som do cais", artista:"Maré de Fita", data:"Sábados · 19h", foto:"banda.jpg", video:"mare.webm" }];
const galeria = [
 {foto:"cais.jpg",nome:"Varanda do Cais",categorias:["Ambiente"]},
 {foto:"sinuca.jpg",nome:"Sinuca de verão",categorias:["Ambiente"]},
 {foto:"bebidas.jpg",nome:"Drinques da varanda",categorias:["Bebidas"]},
 {foto:"brasa.jpg",nome:"Brasa da casa",categorias:["Churrasco"]},
 {foto:"banda.jpg",nome:"Maré de Fita",categorias:["Música ao vivo"]}
];