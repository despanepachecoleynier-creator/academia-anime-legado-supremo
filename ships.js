
const solicitudesShip = {};
const parejas = {};

function solicitarShip(usuario, objetivo) {
  solicitudesShip[objetivo] = usuario;

  return `💌 ${usuario} quiere hacer ship con ${objetivo}.
Esperando aceptación.`;
}

function aceptarShip(usuario) {
  const solicitante = solicitudesShip[usuario];

  if (!solicitante) {
    return "❌ No tienes solicitudes pendientes.";
  }

  parejas[solicitante] = usuario;
  parejas[usuario] = solicitante;

  delete solicitudesShip[usuario];

  return `💞 ¡${solicitante} y ${usuario} ahora son pareja!`;
}

function verPareja(usuario) {
  return parejas[usuario]
    ? `💗 Tu pareja es ${parejas[usuario]}.`
    : "No tienes pareja actualmente.";
}

module.exports = {
  solicitudesShip,
  parejas,
  solicitarShip,
  aceptarShip,
  verPareja
};
