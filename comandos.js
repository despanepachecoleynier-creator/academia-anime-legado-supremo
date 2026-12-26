
const { registrar, perfil, saldo, trabajar } = require("./bot");

function ejecutarComando(id, nombre, texto) {
  const partes = texto.trim().split(" ");
  const comando = partes[0].toLowerCase();

  switch (comando) {
    case "!registro":
      return registrar(id, nombre, partes.slice(1).join(" ") || "Personaje sin nombre");

    case "!perfil":
      return perfil(id);

    case "!saldo":
      return saldo(id);

    case "!trabajar":
      return trabajar(id);

    case "!ayuda":
      return `
👑 ACADEMIA ANIME
!registro [personaje]
!perfil
!saldo
!trabajar
!ayuda
!rango
!clanes
!top
!tienda
!duelo
!ship
      `;

    default:
      return "❓ Comando desconocido. Escribe !ayuda";
  }
}

module.exports = { ejecutarComando };
