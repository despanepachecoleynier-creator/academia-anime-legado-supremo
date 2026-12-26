
const relaciones = {};
const solicitudes = {};

function solicitarShip(usuario1, usuario2) {
  if (usuario1 === usuario2) {
    return "No puedes solicitar una pareja contigo mismo.";
  }

  if (relaciones[usuario1] || relaciones[usuario2]) {
    return "Uno de los usuarios ya tiene pareja.";
  }

  solicitudes[usuario2] = usuario1;

  return "❤️ Solicitud enviada. Esperando aprobación.";
}

function aceptarShip(usuario) {
  const pareja = solicitudes[usuario];

  if (!pareja) return "No tienes solicitudes pendientes.";

  relaciones[usuario] = pareja;
  relaciones[pareja] = usuario;

  delete solicitudes[usuario];

  return "💖 ¡La pareja ha sido registrada!";
}

function consultarPareja(usuario) {
  return relaciones[usuario]
    ? `❤️ Tu pareja es ${relaciones[usuario]}`
    : "Todavía no tienes pareja.";
}

module.exports = {
  relaciones,
  solicitudes,
  solicitarShip,
  aceptarShip,
  consultarPareja
};
