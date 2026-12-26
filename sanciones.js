
const sanciones = {};

function advertir(usuario, motivo) {
  if (!sanciones[usuario]) sanciones[usuario] = [];

  sanciones[usuario].push({
    tipo: "Advertencia",
    motivo
  });

  return `⚠️ ${usuario} recibió una advertencia.
Motivo: ${motivo}`;
}

function suspender(usuario, motivo) {
  if (!sanciones[usuario]) sanciones[usuario] = [];

  sanciones[usuario].push({
    tipo: "Suspensión",
    motivo
  });

  return `⛔ ${usuario} ha sido suspendido.
Motivo: ${motivo}`;
}

function verSanciones(usuario) {
  return sanciones[usuario] || [];
}

module.exports = {
  sanciones,
  advertir,
  suspender,
  verSanciones
};
