const contador = document.getElementById("contador");
const btnDiminuir = document.getElementById("diminuir");
const btnReset = document.getElementById("reset");
const btnAumentar = document.getElementById("aumentar");

let numero = contador.innerHTML;

btnDiminuir.addEventListener("click", () => {
    numero -= 1;
    contador.innerHTML = numero;
    if(numero < 0){
        contador.style.color = "var(--color-negative)";
    } else if (numero == 0) {
        contador.style.color = "var(--color-zero)";
    }
});

btnAumentar.addEventListener("click", () => {
    numero += 1;
    contador.innerHTML = numero;
    if (numero > 0) {
        contador.style.color = "var(--color-positive)";
    } else if (numero == 0) {
        contador.style.color = "var(--color-zero)";
    }
});

btnReset.addEventListener("click", () => {
    numero = 0;
    contador.innerHTML = numero
    contador.style.color = "var(--color-zero)";
});
