const personaje = document.getElementById('personaje');
const obstaculo = document.getElementById('obstaculo')

obstaculo.classList.add('obstaculo-movimiento');

//tecla Espacio
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        saltar();
    }
});

function saltar() {
    if (!personaje.classList.contains('salto')) {
        personaje.classList.add('salto');
        // Quitar la clase 
        setTimeout(() => {
             personaje.classList.remove('salto');
        }, 500);
    }
}

//choca
setInterval(() => {
    const topoPersonaje = parseInt(window.getComputedStyle(personaje).getPropertyValue('top'));
    const leftObstaculo = parseInt(window.getComputedStyle(obstaculo).getPropertyValue('left'));

    if (leftObstaculo < 50 && leftObstaculo > 0 && topoPersonaje >= 150) {

        alert("¡Game Over!");
    }
}, 10);
