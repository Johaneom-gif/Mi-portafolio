
/* =====================================================
   ROTACIÓN DE FOTOGRAFÍAS LATERALES
===================================================== */

const fotosIzquierda = ["johan3.jpg.jpg", "johan4.jpg.jpg", "lateral.jpg.jpg"];
const fotosDerecha = ["johan3.jpg.jpg", "johan4.jpg.jpg", "lateral.jpg.jpg"];

const fotoIzq = document.getElementById("foto-izq");
const fotoDer = document.getElementById("foto-der");

function rotarFotos(imagen, fotos) {
    let posicion = 0;

    setInterval(() => {

        imagen.style.opacity = 0;

        setTimeout(() => {
            posicion = (posicion + 1) % fotos.length;
            imagen.src = fotos[posicion];
            imagen.style.opacity = 1;
        }, 600);

    }, 8000);
}

rotarFotos(fotoIzq, fotosIzquierda);
rotarFotos(fotoDer, fotosDerecha);


/* =====================================================
   MENÚ HAMBURGUESA
===================================================== */

// Obtengo el botón y la lista de navegación del HTML.
const botonMenu = document.getElementById("menu-toggle");
const menu = document.getElementById("menu-principal");

// Escucho cuando el usuario hace clic en el botón.
botonMenu.addEventListener("click", () => {

    // Agrego o quito la clase que muestra el menú.
    const estaAbierto = menu.classList.toggle("menu-abierto");

    // Actualizo el estado del botón.
    botonMenu.setAttribute("aria-expanded", estaAbierto);

    // Cambio el texto accesible según el estado.
    botonMenu.setAttribute(
        "aria-label",
        estaAbierto ? "Cerrar menú" : "Abrir menú"
    );
});

// Cierro el menú cuando el usuario selecciona una opción.
menu.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        menu.classList.remove("menu-abierto");

        botonMenu.setAttribute("aria-expanded", "false");
        botonMenu.setAttribute("aria-label", "Abrir menú");

    });

});
