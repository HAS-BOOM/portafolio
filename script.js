const menuNav = document.getElementById("menu-navegacion");
const enlacesMenu = document.querySelectorAll("#menu-navegacion .boton");
const seccionesPagina = document.querySelectorAll("#Inicio, #Introduccion, #Biografia, #mis_intereses, #Durante_las_clases, #Actividades, #Mi_experiencia_curso");

window.addEventListener("scroll", () => {
    if (menuNav) {
        if (window.scrollY > 120) {
            menuNav.classList.add("menu-fijo");
        } else {
            menuNav.classList.remove("menu-fijo");
        }
    }

    let seccionActual = "";
    seccionesPagina.forEach(sec => {
        const topSeccion = sec.offsetTop - 220;
        if (window.scrollY >= topSeccion) {
            seccionActual = sec.getAttribute("id");
        }
    });

    enlacesMenu.forEach(enlace => {
        enlace.classList.remove("seccion-activa");
        if (enlace.getAttribute("href") === `#${seccionActual}`) {
            enlace.classList.add("seccion-activa");
        }
    });
});
const subtitulo = document.querySelector(".subtitulo");
if (subtitulo) {
    const textoOriginal = subtitulo.textContent;
    subtitulo.textContent = "";
    let i = 0;

    function escribirTexto() {
        if (i < textoOriginal.length) {
            subtitulo.textContent += textoOriginal.charAt(i);
            i++;
            setTimeout(escribirTexto, 45);
        }
    }
    escribirTexto();
}
const cartas = document.querySelectorAll("section:not(#mis_intereses) .card-inner");
cartas.forEach(carta => {
    carta.addEventListener("click", () => {
        if (carta.style.transform === "rotateY(180deg)") {
            carta.style.transform = "rotateY(0deg)";
        } else {
            carta.style.transform = "rotateY(180deg)";
        }
    });
});

const musica = document.getElementById("musica-fondo");
const btnMusica = document.getElementById("btn-musica");

if (musica && btnMusica) {
    musica.volume = 0.3;

    const avisoMusica = document.createElement("span");
    avisoMusica.textContent = "Si quieres música, presiónalo";
    avisoMusica.className = "aviso-musica";

    const contenedorMusica = document.createElement("div");
    contenedorMusica.className = "contenedor-btn-musica";
    btnMusica.parentNode.insertBefore(contenedorMusica, btnMusica);
    contenedorMusica.appendChild(avisoMusica);
    contenedorMusica.appendChild(btnMusica);

    btnMusica.addEventListener("click", (e) => {
        e.stopPropagation();

        avisoMusica.classList.add("oculto");

        if (musica.paused) {
            musica.play()
                .then(() => {
                    btnMusica.textContent = "⏸️";

                    const globoMensaje = document.getElementById("globo-mensaje");
                    const textoMascota = document.getElementById("texto-mascota");
                    const personajeBtn = document.getElementById("personaje-btn");

                    if (globoMensaje && textoMascota) {
                        // Muestra el globo si estaba oculto y cambia el texto
                        globoMensaje.classList.remove("globo-oculto");
                        textoMascota.textContent = "La canción es de una serie llamada Loki de Marvel, la cual es una de mis favoritas.";

                        // Activa la animación de salto del robot
                        if (personajeBtn) {
                            personajeBtn.classList.remove("salto");
                            void personajeBtn.offsetWidth; // Reinicia la animación
                            personajeBtn.classList.add("salto");
                        }
                    }
                })
                .catch((error) => {
                    console.error("Error al reproducir el audio:", error);
                });
        } else {
            musica.pause();
            btnMusica.textContent = "▶️";
        }
    });
}

const tarjetasActividad = document.querySelectorAll(".tarjeta-actividad");
tarjetasActividad.forEach(tarjeta => {
    tarjeta.addEventListener("click", () => {
        tarjeta.classList.toggle("activa");
    });
});

const visorZoom = document.getElementById("visor-zoom");
const imagenAmpliada = document.getElementById("imagen-ampliada");
const cerrarZoom = document.getElementById("cerrar-zoom");
const fotosActividad = document.querySelectorAll(".foto-actividad");

if (visorZoom && imagenAmpliada) {
    fotosActividad.forEach(foto => {
        foto.addEventListener("click", (e) => {
            e.stopPropagation();
            if (!foto.getAttribute("src")) return;
            imagenAmpliada.src = foto.src;
            visorZoom.style.display = "flex";
        });
    });
    visorZoom.addEventListener("click", () => {
        visorZoom.style.display = "none";
    });
}

const cartaJuegos = document.getElementById("carta-juegos");
if (cartaJuegos) {
    const portadaJuegos = cartaJuegos.querySelector(".card-front");
    let golpes = 0;

    portadaJuegos.addEventListener("click", (e) => {
        e.stopPropagation();
        golpes++;
        portadaJuegos.classList.add("golpe-minecraft");
        setTimeout(() => portadaJuegos.classList.remove("golpe-minecraft"), 250);

        if (golpes >= 5) {
            portadaJuegos.classList.add("muerte-minecraft");
        }
    });

    // Si tocas el contenido revelado, la portada reaparece para volver a jugar
    cartaJuegos.querySelector(".card-back").addEventListener("click", () => {
        portadaJuegos.classList.remove("muerte-minecraft");
        golpes = 0;
    });
}

const cartaPeliculas = document.getElementById("carta-peliculas");
if (cartaPeliculas) {
    const portadaPeliculas = cartaPeliculas.querySelector(".card-front");

    portadaPeliculas.addEventListener("click", (e) => {
        e.stopPropagation();
        portadaPeliculas.classList.add("chasquido-marvel");
    });

    cartaPeliculas.querySelector(".card-back").addEventListener("click", () => {
        portadaPeliculas.classList.remove("chasquido-marvel");
    });
}

const cartaLibros = document.getElementById("carta-libros");
if (cartaLibros) {
    const portadaLibros = cartaLibros.querySelector(".card-front");

    portadaLibros.addEventListener("click", (e) => {
        e.stopPropagation();
        portadaLibros.classList.add("abrir-libro");
    });

    cartaLibros.querySelector(".card-back").addEventListener("click", () => {
        portadaLibros.classList.remove("abrir-libro");
    });
}

document.addEventListener("click", function (e) {
    const frenteMusica = e.target.closest("#musica .card-front");
    if (frenteMusica) {
        frenteMusica.classList.add("disco-vinilo");
        if (!window.audioMusicaCarta) {
            window.audioMusicaCarta = new Audio("Musica.mp3");
        }
        window.audioMusicaCarta.currentTime = 0;
        window.audioMusicaCarta.play().catch(() => {});
        return;
    }

    const reversoMusica = e.target.closest("#musica .card-back");
    if (reversoMusica) {
        const frente = document.querySelector("#musica .card-front");
        if (frente) frente.classList.remove("disco-vinilo");
        if (window.audioMusicaCarta) window.audioMusicaCarta.pause();
    }
});

document.addEventListener("click", function (e) {
    const frenteIngles = e.target.closest("#ingles .card-front");
    if (frenteIngles) {
        frenteIngles.classList.add("animar-ingles");
        return;
    }

    const reversoIngles = e.target.closest("#ingles .card-back");
    if (reversoIngles) {
        const frente = document.querySelector("#ingles .card-front");
        if (frente) frente.classList.remove("animar-ingles");
    }
});

const cartaIA = document.getElementById("carta-ia");
if (cartaIA) {
    const portadaIA = cartaIA.querySelector(".card-front");
    let hackeando = false;

    portadaIA.addEventListener("click", (e) => {
        e.stopPropagation();
        if (hackeando) return;
        hackeando = true;
        portadaIA.classList.add("modo-ia");

        const titulos = portadaIA.querySelectorAll("h2, p");
        const textosOriginales = Array.from(titulos).map(t => t.textContent);
        const caracteres = "01#$%&@*?<>";

        const intervalo = setInterval(() => {
            titulos.forEach((el, index) => {
                el.textContent = textosOriginales[index]
                    .split("")
                    .map(letra => letra === " " ? " " : caracteres[Math.floor(Math.random() * caracteres.length)])
                    .join("");
            });
        }, 65);

        setTimeout(() => {
            clearInterval(intervalo);
            titulos.forEach((el, index) => {
                el.textContent = textosOriginales[index];
            });
            portadaIA.classList.remove("modo-ia");
            portadaIA.classList.add("ia-revelada");
            hackeando = false;
        }, 1500);
    });

    cartaIA.querySelector(".card-back").addEventListener("click", () => {
        portadaIA.classList.remove("ia-revelada");
    });
}
document.addEventListener("DOMContentLoaded", () => {
  const globoEl = document.getElementById("globo-mensaje");
  const textoEl = document.getElementById("texto-mascota");
  const cerrarBtn = document.getElementById("cerrar-globo");
  const personajeEl = document.getElementById("personaje-btn");

  // 1. Mensajes al hacer scroll por sección
  const mensajesSecciones = {
    Inicio: "Holaaa, como estas?? espero bien, este trabajo fue hecho con muchas horas de cafe y trasnochadas :)",
    Introduccion: "En este apartado hay una pequeña informacion o induccion de que va el trabajo ",
    Biografia: "Quiere conocer mas de mi? este lugar es el indicado, si no quieres saber mi, sigue bajando",
    mis_intereses: "Aqui podras encontrar algo sobre mi principales gusto y hobbies",
    Durante_las_clases: "Aqui tenemos lo mas importante una retro-alimentacion de las clases",
    Actividades: "Aqui tenemos todos los trabajos presentados, ya sean grupales, entregables o individuales",
    Experiencia: "Mi balance personal y conclusiones finales sobre toda esta experiencia."
  };
  const mensajesTarjetas = {
    "Mi segunda pasión": "Quiere un dato adicional??? mi juego favorito es Red Dead Redemtion 2 y mi primer consola fue una Xbox 360 :)",
    "Interés por tema de I.A": "La inteligencia artificial lo cambio todo, por cierto la I.A que mas uso es Gemini",
    "Libros y demás": "Actualmente no leo mucho, pero mi libro favorito es (La isla del tesoro de Julio Verne)",
    "Peliculas - series": " Las series y peliculas son lo mejor, mi pelicula favorita es World War Z ",
    "Musiquita": "Actualmente mi cancion favorita es (Time in the battle)",
    "ingles": "Me gusta mucho el ingles, me intereso desde: Call of Duty: Moder Warfare 2 (2009) "
  };

  let seccionActiva = "";
  let bloqueadoPorClic = false; 

  function animarSalto() {
    if (!personajeEl) return;
    personajeEl.classList.remove("salto");
    void personajeEl.offsetWidth;
    personajeEl.classList.add("salto");
  }

  function mostrarMensajeMascota(nuevoTexto) {
    if (!textoEl || !globoEl) return;
    textoEl.textContent = nuevoTexto;
    globoEl.classList.remove("globo-oculto");
    animarSalto();
  }
  document.addEventListener("click", (e) => {

    const tarjeta = e.target.closest(".card, .tarjeta, .interes-card, .box, [class*='card'], [class*='tarjeta']");
    
    if (!tarjeta || e.target.closest("#asistente-mascota")) return;
    const tituloEl = tarjeta.querySelector("h2, h3, h4, strong");
    const tituloTexto = tituloEl ? tituloEl.textContent.trim() : "";
    let mensajeFinal = mensajesTarjetas[tituloTexto];

    if (!mensajeFinal) {
      for (const clave in mensajesTarjetas) {
        if (tituloTexto.toLowerCase().includes(clave.toLowerCase())) {
          mensajeFinal = mensajesTarjetas[clave];
          break;
        }
      }
    }
    if (!mensajeFinal && tituloTexto) {
      mensajeFinal = `¡Buena elección! Estás revisando "${tituloTexto}". Sigue explorando las demás tarjetas.`;
    }

    if (mensajeFinal) {
      mostrarMensajeMascota(mensajeFinal);
    
      bloqueadoPorClic = true;
      setTimeout(() => {
        bloqueadoPorClic = false;
      }, 5000);
    }
  });
  function actualizarMensajeScroll() {
    if (bloqueadoPorClic) return;

    const scrollPos = window.scrollY + window.innerHeight * 0.45;

    for (const id in mensajesSecciones) {
      const seccion = document.getElementById(id);
      if (seccion) {
        const top = seccion.offsetTop;
        const height = seccion.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
          if (seccionActiva !== id) {
            seccionActiva = id;
            mostrarMensajeMascota(mensajesSecciones[id]);
          }
          break;
        }
      }
    }
  }

  window.addEventListener("scroll", actualizarMensajeScroll);
  actualizarMensajeScroll();

  cerrarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    globoEl.classList.add("globo-oculto");
  });

  personajeEl.addEventListener("click", () => {
    globoEl.classList.toggle("globo-oculto");
    animarSalto();
  });
});
const encuestaBox = document.getElementById("encuesta-final");
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const contenedorSecreto = document.getElementById("contenedor-secreto");
const btnSecreto = document.getElementById("btn-secreto");
const pantallaBlanca = document.getElementById("pantalla-blanca");
const mensajeTriste = document.getElementById("mensaje-triste");
const imagenPantalla = document.getElementById("imagen-pantalla");
const btnRestaurar = document.getElementById("btn-restaurar");

let temporizadorRestaurar = null;

function activarPantallaBlanca(texto, rutaImagen) {
    if (mensajeTriste) mensajeTriste.textContent = texto;

    if (imagenPantalla) {
        if (rutaImagen) {
            imagenPantalla.src = rutaImagen;
            imagenPantalla.style.display = "block";
        } else {
            imagenPantalla.style.display = "none";
            imagenPantalla.src = "";
        }
    }

    btnRestaurar.classList.add("oculto");
    pantallaBlanca.classList.add("activa");

    clearTimeout(temporizadorRestaurar);
    temporizadorRestaurar = setTimeout(() => {
        btnRestaurar.classList.remove("oculto");
    }, 5000);
}

if (btnSi && btnNo) {
    btnSi.addEventListener("click", () => {
        activarPantallaBlanca("excelente, si obtengo un 5.0 abra parte 2", "celebrando.jpn");
    });

    btnNo.addEventListener("click", () => {
        if (contenedorSecreto) {
            contenedorSecreto.classList.remove("oculto");
        } else {
            activarPantallaBlanca("entonces no lo leas :(", "");
        }
    });
}

if (btnSecreto) {
    btnSecreto.addEventListener("click", () => {
        activarPantallaBlanca("entonces no lo leas :(", "");
    });
}

if (btnRestaurar) {
    btnRestaurar.addEventListener("click", () => {
        pantallaBlanca.classList.remove("activa");
        document.body.classList.add("restaurando-pagina");

        if (contenedorSecreto) {
            contenedorSecreto.classList.add("oculto");
        }

        setTimeout(() => {
            document.body.classList.remove("restaurando-pagina");
        }, 1000);
    });
}


