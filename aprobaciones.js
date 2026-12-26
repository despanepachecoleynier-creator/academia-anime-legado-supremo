
const solicitudes = {};

function solicitarRango(usuario, rango) {
  solicitudes[usuario] = {
    rango,
    estado: "Pendiente"
  };

  return `📜 ${usuario} solicita el rango ${rango}.
⏳ Esperando aprobación del director.`;
}

function aprobarRango(usuario) {
  if (!solicitudes[usuario]) {
    return "❌ No existe ninguna solicitud.";
  }

  solicitudes[usuario].estado = "Aprobada";

  return `👑 Anos Voldigoad aprobó el rango de ${usuario}.`;
}

function rechazarRango(usuario) {
  if (!solicitudes[usuario]) {
    return "❌ No existe ninguna solicitud.";
  }

  solicitudes[usuario].estado = "Rechazada";

  return `❌ Solicitud de ${usuario} rechazada.`;
}

module.exports = {
  solicitudes,
  solicitarRango,
  aprobarRango,
  rechazarRango
};
