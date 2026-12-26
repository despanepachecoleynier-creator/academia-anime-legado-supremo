
const administradores = {};

function nombrarDirector(usuario) {
  administradores[usuario] = "Director";
  return `👑 ${usuario} ahora es Director de la academia.`;
}

function nombrarSubdirector(usuario) {
  administradores[usuario] = "Subdirector";
  return `🏛️ ${usuario} ahora es Subdirector.`;
}

function nombrarAdministrador(usuario) {
  administradores[usuario] = "Administrador";
  return `⚜️ ${usuario} ahora es Administrador.`;
}

function verCargo(usuario) {
  return administradores[usuario] || "Estudiante";
}

function tienePermiso(usuario) {
  return ["Director", "Subdirector", "Administrador"]
    .includes(administradores[usuario]);
}

module.exports = {
  administradores,
  nombrarDirector,
  nombrarSubdirector,
  nombrarAdministrador,
  verCargo,
  tienePermiso
};
