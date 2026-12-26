
const clanes = {};

function crearClan(id, nombre, lider) {
  if (clanes[id]) return "Este clan ya existe.";

  clanes[id] = {
    nombre,
    lider,
    miembros: [lider],
    nivel: 1,
    tesoro: 0,
    territorios: []
  };

  return `🏰 El clan ${nombre} ha sido fundado.`;
}

function unirseClan(id, estudiante) {
  const clan = clanes[id];

  if (!clan) return "Clan no encontrado.";
  if (clan.miembros.includes(estudiante)) {
    return "Ya perteneces a este clan.";
  }

  clan.miembros.push(estudiante);

  return `⚔️ ${estudiante} se ha unido a ${clan.nombre}.`;
}

function consultarClanes() {
  return Object.values(clanes).map(clan =>
    `🏰 ${clan.nombre} | Líder: ${clan.lider} | Miembros: ${clan.miembros.length}`
  ).join("\n") || "Todavía no hay clanes.";
}

module.exports = {
  clanes,
  crearClan,
  unirseClan,
  consultarClanes
};
