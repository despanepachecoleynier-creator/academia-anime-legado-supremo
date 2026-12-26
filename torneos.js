
const torneos = {};

function crearTorneo(nombre, premio) {
  if (torneos[nombre]) {
    return "❌ Este torneo ya existe.";
  }

  torneos[nombre] = {
    premio,
    participantes: [],
    estado: "Abierto"
  };

  return `🏆 Torneo ${nombre} creado.
💰 Premio: ${premio} Puntos supremos.`;
}

function unirseTorneo(usuario, nombre) {
  const torneo = torneos[nombre];

  if (!torneo || torneo.estado !== "Abierto") {
    return "❌ Torneo no disponible.";
  }

  if (torneo.participantes.includes(usuario)) {
    return "Ya estás inscrito.";
  }

  torneo.participantes.push(usuario);

  return `⚔️ ${usuario} se inscribió en ${nombre}.`;
}

function verTorneo(nombre) {
  const torneo = torneos[nombre];

  if (!torneo) return "Torneo inexistente.";

  return {
    premio: torneo.premio,
    participantes: torneo.participantes,
    estado: torneo.estado
  };
}

module.exports = {
  torneos,
  crearTorneo,
  unirseTorneo,
  verTorneo
};
