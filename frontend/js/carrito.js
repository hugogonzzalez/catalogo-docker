//Guardar carrito por usuario
function claveCarrito(){
    //Leer sesion guardada
    const sesion = JSON.parse(localStorage.getItem('sesion'));
    
    if(!sesion){
        return null;
    }

    return 'carrito_' + sesion.email;
}

//Leer carrito
function obtenerCarrito() {
    const clave = claveCarrito();

    if(!clave){
        return[];
    }
    //Leer lo que hay guardado
    const guardado = localStorage.getItem(clave);

    if(guardado) {
        return JSON.parse(guardado);
    } else {
        return [];
    }
}

//Guardar carrito del usuario, sin sesion no guarda
function guardarCarrito(carrito) {
    const clave = claveCarrito();
    if (clave) {
        localStorage.setItem(clave, JSON.stringify(carrito));
    }
}

//Añadir producto al carrito
function anadirAlCarrito() {

    if(!claveCarrito()){
        abrirLogin();
        return;
    }
    const articulo = buscarArticulo(colorActual, tallaActual); //busca los elegidos //sacar precio
    const color = producto.colores.find(c => c.refColor === colorActual);
    const talla = producto.tallas.find(t => t.refTalla === tallaActual);

    const carrito = obtenerCarrito();

    carrito.push({
        titulo: producto.titulo,
        color: color.descColor,
        talla: talla.descTalla,
        precio: Number(articulo.pvp)

    });
    
    guardarCarrito(carrito);

    //Act el numero del carrito de la barra
    pintarBarra();
}

//Contar prod para la barra
function contarCarrito(){
    return obtenerCarrito().length;
}

//Abrir carrito y pintar los productos
function abrirCarrito() {
    const carrito = obtenerCarrito();
    let lista = '';
    let total = 0;

    carrito.forEach((item, i) => {
        lista += `
            <div class="carrito-item">
                <div class="carrito-texto">
                    <strong>${item.titulo}</strong>
                    <span>${quitarNumero(item.color)} · ${item.talla}</span>
                </div>
                <span class="carrito-precio">${item.precio.toFixed(2)} €</span>
                <button class="carrito-quitar" onclick="quitarDelCarrito(${i})">Eliminar</button>
            </div>`;
        total += item.precio;
        
    });

    if(carrito.length === 0) {
        lista = `<p>El carrito esta vacio</p>`;
    }

    document.getElementById('carrito-lista').innerHTML = lista;
    document.getElementById('carrito-total').innerHTML = total.toFixed(2) + ' €';
    document.getElementById('modal-carrito').classList.remove('oculto');
}

function quitarDelCarrito(i){
    const carrito = obtenerCarrito();
    carrito.splice(i, 1);//Quita 1 elemento en la posicion i
    guardarCarrito(carrito);

    abrirCarrito();
    pintarBarra();
}

function cerrarCarrito() {
    document.getElementById('modal-carrito').classList.add('oculto');
}


function finalizarCompra() {
    const carrito = obtenerCarrito();

    // Si no hay productos solo avisa
    if (carrito.length === 0) {
        document.getElementById('carrito-lista').innerHTML = '<p>No hay productos para comprar.</p>';
        return;
    }

    guardarCarrito([]);  // Vaciamos el carrito
    pintarBarra();       // La barra vuelve a mostrar 0

    document.getElementById('carrito-lista').innerHTML = '<p>¡Gracias por tu compra!</p>';
    document.getElementById('carrito-total').textContent = '0.00 €';
}