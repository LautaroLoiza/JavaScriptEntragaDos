
//Comentario personal para recordar como funciona el localStorage, aca primero traigo el array si agrego un producto entra a la primera condicion que es todos los productos mas el nuevo
let productos = JSON.parse(localStorage.getItem("productos")) || [
    { nombre: "CocaCola", precio: 20 },
    { nombre: "Pepsi", precio: 35 },
    { nombre: "Fernet", precio: 50 },
    { nombre: "Sprite", precio: 12 }
];


let productosContainer = document.getElementById("productos-container");

function productosEstrutura(productos) {
	productos.forEach(producto => {
		const card = document.createElement("div")
		card.innerHTML = 
			`<h2 class="titulo-producto">${producto.nombre}</h2>
			<p class="precio">Precio: $${producto.precio}</p>`;
		productosContainer.appendChild(card);
	});
}

productosEstrutura(productos);

let input = document.getElementById("input")

input.onchange = () => {
    const productoExiste = productos.find(producto => producto.nombre.toLowerCase() === input.value.toLowerCase());
    if (productoExiste) {
        productosContainer.innerHTML = 
           ` <div id="modalUno">
                <strong>El producto "${productoExiste.nombre}" ya existe</strong><br>
                Precio: $${productoExiste.precio}
                <button id="cerrar-modal">Cerrar</button>
            </div>` + productosContainer.innerHTML;
        document.getElementById("cerrar-modal").onclick = () => { document.getElementById("modalUno").remove();};
    } else { 

    productosContainer.innerHTML =
        ` <div id="modalDos">
            <strong>Producto no encontrado.</strong><br>
            Ingrese el precio para <b>"${input.value}"</b>:<br>
            <input id="precio">
            <button class="agregar-producto" id="agregar-producto">Agregar</button>
            <button class="cerrar-agregar" id="cerrar-agregar">Cerrar</button>
        </div>`+ productosContainer.innerHTML;

       document.getElementById("agregar-producto").onclick = () => {
        const precio = document.getElementById("precio").value;
        if (precio > 0) {
            productos.push({ nombre: input.value, precio: precio });
            localStorage.setItem("productos", JSON.stringify(productos));
            productosContainer.innerHTML = "";
            productosEstrutura(productos);
        } else {
            alert(`${precio < 0 ? "El precio no puede ser negativo" : "El precio no puede ser cero."}`);
        }
      
    };
        document.getElementById("cerrar-agregar").onclick = () => {
        document.getElementById("modalDos").remove();
    };
}
}