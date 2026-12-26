
const familias = {};

function crearFamilia(id, nombre, fundador) {
  if (familias[id]) return "La familia ya existe.";

  familias[id] = {
    nombre,
    lider: fundador,
    miembros: [fundador],
    heredero: null
  };

  return `👑 La familia ${nombre} ha sido fundada.`;
}

function unirseFamilia(id, usuario) {
  const familia = familias[id];

  if (!familia) return "Familia no encontrada.";
  if (familia.miembros.includes(usuario)) {
    return "Ya perteneces a esta familia.";
  }

  familia.miembros.push(usuario);

  return `🏰 ${usuario} pertenece ahora a ${familia.nombre}.`;
}

function nombrarHeredero(id, usuario) {
  const familia = familias[id];

  if (!familia) return "Familia no encontrada.";
  if (!familia.miembros.includes(usuario)) {
    return "El heredero debe pertenecer a la familia.";
  }

  familia.heredero = usuario;

  return `👑 ${usuario} ha sido nombrado heredero.`;
}

module.exports = {
  familias,
  crearFamilia,
  unirseFamilia,
  nombrarHeredero
};
