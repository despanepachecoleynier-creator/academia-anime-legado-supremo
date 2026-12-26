
const tienda = {
  espada: { precio: 500, nombre: "⚔️ Espada mágica" },
  armadura: { precio: 1000, nombre: "🛡️ Armadura divina" },
  pocion: { precio: 200, nombre: "🧪 Poción mágica" },
  corona: { precio: 2500, nombre: "👑 Corona imperial" }
};

const inventarios = {};

function comprar(usuario, objeto, saldo) {
  const articulo = tienda[objeto];

  if (!articulo) return "❌ Objeto inexistente.";
  if (saldo < articulo.precio) return "💰 No tienes suficientes puntos.";

  if (!inventarios[usuario]) inventarios[usuario] = [];

  inventarios[usuario].push(articulo.nombre);

  return `✅ Compraste ${articulo.nombre}.`;
}

function verInventario(usuario) {
  return inventarios[usuario] || [];
}

module.exports = { tienda, inventarios, comprar, verInventario };
