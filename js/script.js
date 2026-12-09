let navbar = document.querySelector('.menu-ham');
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
    
}





let modal = document.querySelector('.forma');
document.querySelector('#infor').onclick = () => {
    modal.classList.toggle('active');
    
}
const imagenes = document.querySelectorAll(".imagen");

// Seleccionar las flechas
const siguiente = document.getElementById("siguiente");
const anterior = document.getElementById("anterior");


// FUNCIÓN PARA AVANZAR

function avanzar() {

    imagenes.forEach(imagen => {

        if (imagen.classList.contains("posicion1")) {

            imagen.classList.toggle("posicion1");
            imagen.classList.toggle("posicion2");

        } else if (imagen.classList.contains("posicion2")) {

            imagen.classList.toggle("posicion2");
            imagen.classList.toggle("posicion3");

        } else if (imagen.classList.contains("posicion3")) {

            imagen.classList.toggle("posicion3");
            imagen.classList.toggle("posicion4");

        } else if (imagen.classList.contains("posicion4")) {

            imagen.classList.toggle("posicion4");
            imagen.classList.toggle("posicion1");

        }

    });

}


// FUNCIÓN PARA RETROCEDER

function retroceder() {

    imagenes.forEach(imagen => {

        if (imagen.classList.contains("posicion1")) {

            imagen.classList.toggle("posicion1");
            imagen.classList.toggle("posicion4");

        } else if (imagen.classList.contains("posicion4")) {

            imagen.classList.toggle("posicion4");
            imagen.classList.toggle("posicion3");

        } else if (imagen.classList.contains("posicion3")) {

            imagen.classList.toggle("posicion3");
            imagen.classList.toggle("posicion2");

        } else if (imagen.classList.contains("posicion2")) {

            imagen.classList.toggle("posicion2");
            imagen.classList.toggle("posicion1");

        }

    });

}


// Eventos de los botones

siguiente.addEventListener("click", avanzar);

anterior.addEventListener("click", retroceder);


