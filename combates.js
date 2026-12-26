
const combates = {};

function iniciarDuelo(id1, id2) {
  if (id1 === id2) return "No puedes retarte a ti mismo.";

  const clave = `${id1}-${id2}`;

  if (combates[clave]) return "Ya existe este desafío.";

  combates[clave] = {
    jugador1: id1,
    jugador2: id2,
    estado: "Pendiente"
  };

  return "⚔️ ¡Desafío enviado! Esperando aceptación.";
}

function aceptarDuelo(id1, id2) {
  const clave = `${id1}-${id2}`;
  const duelo = combates[clave];

  if (!duelo || duelo.estado !== "Pendiente") {
    return "No existe un desafío pendiente.";
  }

  duelo.estado = "Aceptado";

  return "🔥 ¡El combate ha sido aceptado!";
}

function listarCombates() {
  return Object.values(combates);
}

module.exports = {
  combates,
  iniciarDuelo,
  aceptarDuelo,
  listarCombates
};
