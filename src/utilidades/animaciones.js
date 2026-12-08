import { animate, inView } from 'motion';

const observadoresActivos = new WeakMap();

export function activarReveladoPantalla(pantalla) {
  if (!pantalla) return;

  const reduceMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const elementos = pantalla.querySelectorAll('[data-revelar]');
  if (!elementos.length) return;

  if (reduceMovimiento) {
    elementos.forEach((el) => {
      el.style.opacity = '1';
      el.style.filter = 'none';
      el.style.transform = 'none';
    });
    return;
  }

  const detenerAnterior = observadoresActivos.get(pantalla);
  if (detenerAnterior) detenerAnterior();

  // Reinicia el estado difuminado para que aparezca suavemente al entrar o hacer scroll
  elementos.forEach((el) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(16px)';
    el.style.filter = 'blur(8px)';
  });

  const detener = inView(
    elementos,
    (elemento) => {
      const retraso = Number(elemento.dataset.retraso || 0);
      animate(
        elemento,
        {
          opacity: [0, 1],
          transform: ['translateY(16px)', 'translateY(0px)'],
          filter: ['blur(8px)', 'blur(0px)'],
        },
        {
          duration: 0.75,
          delay: retraso,
          ease: [0.22, 1, 0.36, 1],
        }
      );
    },
    {
      root: pantalla,
      amount: 0.05,
    }
  );

  observadoresActivos.set(pantalla, detener);
}
