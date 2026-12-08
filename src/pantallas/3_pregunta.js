import confetti from 'canvas-confetti';

const MENSAJES_NO = [
  '¿Segura?',
  'Nop jajaja',
];

const NOTAS_TARJETA = [
  '¿en serio intentaste tocar "No"? jajaja',
  'última oportunidad antes que desaparezca...',
];

const MAX_INTENTOS_NO = 3;

export function iniciarPantallaPregunta(contenedor, irAPantalla) {
  const pantalla = contenedor.querySelector('#pantallaPregunta');
  const botonNo = contenedor.querySelector('#botonNo');
  const botonSi = contenedor.querySelector('#botonSi');
  const notaPregunta = contenedor.querySelector('#notaPregunta');
  const etiquetaPregunta = contenedor.querySelector('#etiquetaPregunta');
  const musicaFondo = document.getElementById('musicaFondo');

  let intentosNo = 0;
  let ultimoSalto = 0;
  let posActual = { x: 0, y: 0 };

  if (botonNo && pantalla) {
    const calcularNuevaPosicion = () => {
      const anchoPantalla = pantalla.clientWidth;
      const altoPantalla = pantalla.clientHeight;
      const anchoBoton = botonNo.offsetWidth;
      const altoBoton = botonNo.offsetHeight;

      const margenX = 16;
      const minY = 80;
      const maxX = Math.max(margenX, anchoPantalla - anchoBoton - margenX);
      const maxY = Math.max(minY, altoPantalla - altoBoton - 32);

      let mejorX = margenX;
      let mejorY = minY;
      let mejorDistancia = -1;

      for (let i = 0; i < 14; i += 1) {
        const candidatoX = margenX + Math.random() * (maxX - margenX);
        const candidatoY = minY + Math.random() * (maxY - minY);
        const distancia = Math.hypot(candidatoX - posActual.x, candidatoY - posActual.y);

        if (distancia > mejorDistancia) {
          mejorDistancia = distancia;
          mejorX = candidatoX;
          mejorY = candidatoY;
        }
      }

      posActual = {
        x: Math.min(Math.max(mejorX, margenX), maxX),
        y: Math.min(Math.max(mejorY, minY), maxY),
      };
      return posActual;
    };

    const esquivarBotonNo = (evento) => {
      evento.preventDefault();
      evento.stopPropagation();
      ultimoSalto = Date.now();
      intentosNo += 1;

      if (navigator.vibrate) {
        navigator.vibrate(15);
      }

      // Al intento 10 desaparece el "No" y solo queda el "Sí" transformado
      if (intentosNo >= MAX_INTENTOS_NO) {
        botonNo.style.opacity = '0';
        botonNo.style.scale = '0.4';
        botonNo.style.pointerEvents = 'none';

        setTimeout(() => {
          botonNo.classList.add('hidden');
          botonNo.parentElement?.classList.add('hidden');
        }, 320);

        if (etiquetaPregunta) {
          etiquetaPregunta.textContent = 'Modo sin escapatoria ♥';
        }
        if (notaPregunta) {
          notaPregunta.textContent = 'bueno... oficialmente te quedaste sin opciones jajaja';
        }
        if (botonSi) {
          botonSi.textContent = 'No puedes decir que no mi amorrrrr :)';
          botonSi.style.scale = '1.03';
          botonSi.classList.add('py-5', 'shadow-xl');
        }
        return;
      }

      // En el primer toque lo soltamos desde su coordenada exacta
      if (!botonNo.classList.contains('boton-no-libre')) {
        const rectPantalla = pantalla.getBoundingClientRect();
        const rectBoton = botonNo.getBoundingClientRect();
        posActual = {
          x: rectBoton.left - rectPantalla.left,
          y: rectBoton.top - rectPantalla.top,
        };

        botonNo.classList.add('boton-no-libre');
        botonNo.style.translate = `${posActual.x}px ${posActual.y}px`;
        void botonNo.offsetWidth;
      }

      // Primero actualizamos el texto para medir bien el nuevo ancho del botón
      botonNo.textContent = MENSAJES_NO[(intentosNo - 1) % MENSAJES_NO.length];
      if (notaPregunta) {
        notaPregunta.textContent = NOTAS_TARJETA[(intentosNo - 1) % NOTAS_TARJETA.length];
      }

      const escalaNo = Math.max(0.82, 1 - intentosNo * 0.02);
      const { x, y } = calcularNuevaPosicion();
      botonNo.style.translate = `${x}px ${y}px`;
      botonNo.style.scale = String(escalaNo);

      if (botonSi) {
        const escalaSi = Math.min(1.06, 1 + intentosNo * 0.006);
        botonSi.style.scale = String(escalaSi);
      }
    };

    botonNo.addEventListener('pointerdown', esquivarBotonNo);
    botonNo.addEventListener('click', (evento) => {
      evento.preventDefault();
      evento.stopPropagation();
    });
  }

  if (botonSi) {
    botonSi.addEventListener('click', () => {
      if (Date.now() - ultimoSalto < 300) return;

      const colores = ['#5c1e26', '#b58d47', '#f6f1e7', '#d4a373'];
      confetti({
        particleCount: 70,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.7 },
        colors: colores,
      });
      confetti({
        particleCount: 70,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.7 },
        colors: colores,
      });

      if (musicaFondo) {
        musicaFondo.play().catch(() => {
          // Si aún no existe public/assets/cancion.mp3, la app continúa sin errores
        });
      }

      irAPantalla(3);
    });
  }
}
