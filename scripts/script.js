const contenedor = document.querySelector(".cuadricula");
const boton = document.querySelector(".btn");

function creadorDeCuadrados(cantidad) {
    for (let i = 0; i < cantidad; i++) {
        const fila = document.createElement("div");
        fila.classList.add("fila");
        contenedor.appendChild(fila);
        for (let j = 0; j < cantidad; j++) {
            const cuadrado = document.createElement("div");
            cuadrado.classList.add("cuadrado");
            fila.appendChild(cuadrado);
        }
    }
}
creadorDeCuadrados(16);

contenedor.addEventListener("mouseover", (e)=>{
    if(e.target.classList.contains("cuadrado")){
       e.target.style.backgroundColor="purple";
    }
});

boton.addEventListener("click", (e) => {
    const respuesta = prompt("Ingrese la cantidad de filas y cuadrados que desea... (El maximo es 100)");
    if (respuesta === null) {
        return;
    }
    const cant = Number(respuesta);
    if (Number.isInteger(cant) && cant <= 100 && cant > 0) {
        contenedor.replaceChildren();
        creadorDeCuadrados(cant);
    } else {
        alert("Valor invalido");
    }
});