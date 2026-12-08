// Fecha oficial de aniversario: 16 de diciembre de 2024
// (Si prefieres contar desde el primer día, cambia a '2024-12-04T00:00:00')
const FECHA_ANIVERSARIO = new Date('2024-12-16T00:00:00');

export function iniciarContador(contenedor = document) {
  const diasEl = contenedor.querySelector('#dias');
  const horasEl = contenedor.querySelector('#horas');
  const minutosEl = contenedor.querySelector('#minutos');
  const segundosEl = contenedor.querySelector('#segundos');

  if (!diasEl || !horasEl || !minutosEl || !segundosEl) return;

  const actualizar = () => {
    const ahora = new Date();
    const diferencia = Math.max(0, ahora - FECHA_ANIVERSARIO);

    diasEl.textContent = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    horasEl.textContent = String(Math.floor((diferencia / (1000 * 60 * 60)) % 24)).padStart(2, '0');
    minutosEl.textContent = String(Math.floor((diferencia / (1000 * 60)) % 60)).padStart(2, '0');
    segundosEl.textContent = String(Math.floor((diferencia / 1000) % 60)).padStart(2, '0');
  };

  actualizar();
  return setInterval(actualizar, 1000);
}
