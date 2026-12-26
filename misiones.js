
const misiones = {};

function asignarMision(usuario, nombre) {
  misiones[usuario] = {
    nombre: nombre,
    completada: false,
    recompensa: 500,
    experiencia: 100
  };

  return `📜 Nueva misión para ${usuario}: ${nombre}`;
}

function completarMision(usuario) {
  if (!misiones[usuario]) {
    return "❌ No tienes misiones.";
  }

  if (misiones[usuario].completada) {
    return "⚠️ Ya completaste esta misión.";
  }

  misiones[usuario].completada = true;

  return `🏆 Misión completada.
  💰 +500 Puntos supremos
  ⭐ +100 EXP`;
}

module.exports = {
  misiones,
  asignarMision,
  completarMision
};
