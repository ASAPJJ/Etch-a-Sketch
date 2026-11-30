const contenedor = document.querySelector(".cuadricula");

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
       e.target.style.backgroundColor="pink";
    }
})