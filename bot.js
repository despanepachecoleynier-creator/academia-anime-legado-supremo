
const config = {
  nombre: "Academia Anime: Legado Supremo",
  director: "Anos Voldigoad",
  moneda: "Puntos Supremos"
};

const estudiantes = {};

function registrar(id, nombre, personaje) {
  if (estudiantes[id]) return "Ya estás registrado.";

  estudiantes[id] = {
    nombre,
    personaje,
    nivel: 1,
    experiencia: 0,
    puntos: 100,
    rango: "Novato",
    poder: 100,
    magia: 100,
    defensa: 100,
    reputacion: 0,
    victorias: 0,
    derrotas: 0,
    clan: null,
    familia: null
  };

  return `👑 Bienvenido ${nombre} a ${config.nombre}`;
}

function perfil(id) {
  const e = estudiantes[id];
  if (!e) return "Primero debes registrarte.";

  return `
👑 PERFIL ACADÉMICO
Nombre: ${e.nombre}
Personaje: ${e.personaje}
Nivel: ${e.nivel}
Experiencia: ${e.experiencia}
Rango: ${e.rango}
Poder: ${e.poder}
Magia: ${e.magia}
Defensa: ${e.defensa}
Reputación: ${e.reputacion}
Puntos: ${e.puntos}
Victorias: ${e.victorias}
Derrotas: ${e.derrotas}
Clan: ${e.clan || "Ninguno"}
Familia: ${e.familia || "Ninguna"}
`;
}

function subirNivel(id) {
  const e = estudiantes[id];
  if (!e) return "Estudiante no encontrado.";

  e.experiencia += 100;
  e.nivel++;
  e.poder += 10;
  e.magia += 10;
  e.defensa += 10;

  return `⭐ ¡Has alcanzado el nivel ${e.nivel}!`;
}

function saldo(id) {
  const e = estudiantes[id];
  return e ? `💰 Tienes ${e.puntos} Puntos Supremos.` : "No estás registrado.";
}

function trabajar(id) {
  const e = estudiantes[id];
  if (!e) return "Primero debes registrarte.";

  e.puntos += 50;
  return "💰 Has ganado 50 Puntos Supremos.";
}

module.exports = {
  config,
  estudiantes,
  registrar,
  perfil,
  subirNivel,
  saldo,
  trabajar
};
