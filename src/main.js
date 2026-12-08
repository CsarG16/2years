import html2Pase from './pantallas/2_pase.html?raw';
import html3Pregunta from './pantallas/3_pregunta.html?raw';
import html4Final from './pantallas/4_final.html?raw';
import { iniciarContador } from './utilidades/contador.js';
import { activarReveladoPantalla } from './utilidades/animaciones.js';
import { iniciarPantallaPase } from './pantallas/2_pase.js';
import { iniciarPantallaPregunta } from './pantallas/3_pregunta.js';

document.body.classList.add('app-lista');

const contenedorPantallas = document.getElementById('pantallas');
const barrasProgreso = document.querySelectorAll('.barra-progreso');
const portadaBienvenida = document.getElementById('portadaBienvenida');

function abrirPortada() {
  if (!portadaBienvenida || portadaBienvenida.classList.contains('oculta')) return;
  portadaBienvenida.classList.add('oculta');
  activarReveladoPantalla(pantallas[0]);
}

if (portadaBienvenida) {
  portadaBienvenida.addEventListener('click', abrirPortada);
  portadaBienvenida.addEventListener('keydown', (evento) => {
    if (evento.key === 'Enter' || evento.key === ' ') {
      evento.preventDefault();
      abrirPortada();
    }
  });
}

contenedorPantallas.insertAdjacentHTML(
  'beforeend',
  [html2Pase, html3Pregunta, html4Final].join('')
);

const pantallas = contenedorPantallas.querySelectorAll('.pantalla');

function irAPantalla(indice) {
  const destino = Math.max(0, Math.min(indice, pantallas.length - 1));

  pantallas.forEach((pantalla, i) => {
    const esDestino = i === destino;
    pantalla.classList.toggle('activa', esDestino);
    if (esDestino) {
      pantalla.scrollTop = 0;
      activarReveladoPantalla(pantalla);
    }
  });

  barrasProgreso.forEach((barra, i) => {
    barra.classList.toggle('activa', i <= destino);
  });
}

contenedorPantallas.querySelectorAll('[data-ir-pantalla]').forEach((boton) => {
  boton.addEventListener('click', () => {
    irAPantalla(Number(boton.dataset.irPantalla));
  });
});

iniciarContador(contenedorPantallas);
iniciarPantallaPase(contenedorPantallas);
iniciarPantallaPregunta(contenedorPantallas, irAPantalla);

const fotoPareja = contenedorPantallas.querySelector('#fotoPareja');
const fotoPlaceholder = contenedorPantallas.querySelector('#fotoPlaceholder');
if (fotoPareja && fotoPlaceholder) {
  const mostrarFotoSiCarga = () => {
    if (fotoPareja.naturalWidth > 0) {
      fotoPareja.classList.remove('hidden');
      fotoPlaceholder.classList.add('hidden');
    }
  };
  if (fotoPareja.complete) {
    mostrarFotoSiCarga();
  } else {
    fotoPareja.addEventListener('load', mostrarFotoSiCarga);
  }
}
