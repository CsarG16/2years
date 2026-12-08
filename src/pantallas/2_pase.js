export function iniciarPantallaPase(contenedor) {
  const checks = contenedor.querySelectorAll('.check-carta');
  const mensaje = contenedor.querySelector('#mensajeChecklist');

  if (!checks.length || !mensaje) return;

  const actualizarEstado = () => {
    const todosMarcados = Array.from(checks).every((check) => check.checked);
    mensaje.classList.toggle('opacity-0', !todosMarcados);
    mensaje.classList.toggle('opacity-100', todosMarcados);
  };

  checks.forEach((check) => {
    check.addEventListener('change', actualizarEstado);
  });
}
