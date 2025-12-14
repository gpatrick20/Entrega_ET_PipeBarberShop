export function generarHorarios(inicio = 12, fin = 19) {
  const horarios = [];
  let hora = inicio;
  while (hora <= fin) {
    horarios.push(hora);
    hora += 0.5;
  }
  return horarios;
}

export function formatoHora(horaDecimal) {
  const horas = Math.floor(horaDecimal);
  const minutos = horaDecimal % 1 === 0.5 ? "30" : "00";
  return `${horas}:${minutos}`;
}
