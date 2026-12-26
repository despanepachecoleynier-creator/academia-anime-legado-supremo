
const territorios = {};

function crearTerritorio(id, nombre) {
  if (territorios[id]) return "Ese territorio ya existe.";

  territorios[id] = {
    nombre,
    propietario: null,
    nivel: 1,
    ingresos: 100
  };

  return `🏰 Territorio ${nombre} creado.`;
}

function conquistar(id, clan) {
  const territorio = territorios[id];

  if (!territorio) return "Territorio no encontrado.";

  territorio.propietario = clan;

  return `👑 ${clan} ahora controla ${territorio.nombre}.`;
}

function listarTerritorios() {
  return Object.values(territorios).map(t =>
    `${t.nombre} | Dueño: ${t.propietario || "Libre"}`
  ).join("\n") || "No hay territorios.";
}

module.exports = {
  territorios,
  crearTerritorio,
  conquistar,
  listarTerritorios
};
