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
const btnArriba = document.getElementById("btn-arriba");

window.addEventListener("scroll", () => {
    if (btnArriba) {
        if (window.scrollY > 300) {
            btnArriba.style.display = "block";
        } else {
            btnArriba.style.display = "none";
        }
    }
});

const musica = document.getElementById("musica-fondo");
const btnMusica = document.getElementById("btn-musica");

if (musica && btnMusica) {
    musica.volume = 0.3;

    btnMusica.addEventListener("click", (e) => {
        e.stopPropagation();

        if (musica.paused) {
            musica.play()
                .then(() => {
                    btnMusica.textContent = "⏸️";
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

  const mensajesSecciones = {
    Inicio: "¡Hola! Estás en el inicio. Desliza hacia abajo y te cuento sobre cada parte.",
    Introduccion: "Aquí te presento de qué trata este portafolio y los objetivos del curso.",
    Biografia: "Esta es mi mini biografía: un poco sobre quién soy, lo que estudio y mi enfoque.",
    mis_intereses: "En esta sección comparto lo que me apasiona. ¡Haz clic en las tarjetas centrales!",
    Durante_las_clases: "Aquí resumo lo aprendido en clase, herramientas vistas y conceptos clave.",
    Actividades: "Estos son los trabajos y prácticas desarrolladas durante el curso.",
    Experiencia: "Mi balance personal y conclusiones finales sobre toda esta experiencia."
  };

  let seccionActiva = "";

  function animarSalto() {
    if (!personajeEl) return;
    personajeEl.classList.remove("salto");
    void personajeEl.offsetWidth;
    personajeEl.classList.add("salto");
  }

  function actualizarMensajeScroll() {
    const scrollPos = window.scrollY + window.innerHeight * 0.45;

    for (const id in mensajesSecciones) {
      const seccion = document.getElementById(id);
      if (seccion) {
        const top = seccion.offsetTop;
        const height = seccion.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
          if (seccionActiva !== id) {
            seccionActiva = id;
            textoEl.textContent = mensajesSecciones[id];
            globoEl.classList.remove("globo-oculto");
            animarSalto();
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