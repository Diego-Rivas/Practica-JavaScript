//El punto de partida del programa es el boton "Calcular"

//1. Almacenamos la referencia al boton en una constante
const btnCalcularPrecio = document.getElementById("calcularPrecio")

//2. Agregamos un "Event Listener" al boton de "Calcular" para controlar lo q sucede cuando el usuario hace clic en el.
btnCalcularPrecio.addEventListener("click", function(e){
    //3. Evitamos que el formulario se envie y recargue la pagina
    e.preventDefault(); //El forms no se manda

    //4. Capturamos los valores de los campos que el usuario introdujo en los campos del formulario
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const iva = document.getElementById("iva").value;

    //5. Establecer el valor del iva
    let valorIva = 0;

    if(iva == 1){
        valorIva = 0.13; //IVA del 13%
    }
    else {
        valorIva = 0.0;
    }

    //6. Calcular precios
    const ivaProducto = precio * valorIva;

    const precioFinal = precio + ivaProducto;

    //7. Mostrar el resultado al usuario
    document.getElementById("nombreProducto").textContent = nombre;
    document.getElementById("precioOriginal").textContent = precio.toFixed(2);//Para redondear decimales
    document.getElementById("precioFinal").textContent = precioFinal.toFixed(2);

    //8. hacer visible la seccion de resultados
    document.getElementById("resultados").classList.remove("d-none");
});