let listaFamilias = [];
let articulos = [];
let colorActual = ''; // color elegido
let tallaActual = ''; // talla elegida

// Pintar Familias
async function pintarFamilias() {
    
    const datos = await getFamilias();

    const familias = Object.values(datos); //El object value coge lo que hay en datos y lo transforma en un array

    listaFamilias = familias;
    
    let html = '<h3>Familias</h3>';
    familias.forEach((f, indice) => { html += `<button onclick="pintarSubfamilias(${indice})">${quitarNumero(f.descripcion)}</button>`;
    });

    document.getElementById('menu').innerHTML = html;
}

pintarFamilias();

//Pintar Subfamilias
async function pintarSubfamilias(indice) {
    //console.log(indice);

    const familia = listaFamilias[indice];
    const subfamilias = familia.subfamilias;

    let html = `<h3>${quitarNumero(familia.descripcion)}</h3><div class="subfamilias">`;
    subfamilias.forEach(sf => { html += `<button onclick="pintarProductos('${sf.refsubfamilia}', '${sf.descripcion}')">${quitarNumero(sf.descripcion)}</button>`; // refsubfamilia es el codigo de la subfa 
    });
    html += `</div>`;

    document.getElementById('contenido').innerHTML = html;
}

//Pintar productos
async function pintarProductos(codigo, nombre) {

    const productos = await getProductosSubfamilias(codigo);

    //Si no hay articulos
    if (!productos || productos.length === 0) {
        contenido.innerHTML = `<div class="sin-articulos"><h3>${quitarNumero(nombre)}</h3><p>No hay artículos disponibles.</p>
        </div>`;
        return;
    }

    let html = `<h3>${quitarNumero(nombre)}</h3><div class="productos">`;
   productos.forEach(p => {
        //La imagen solo se escribe si el producto la tiene si no carga la imagen la elimina
        const imagen = p.img_ppal_min ? `<img src="${p.img_ppal_min}" alt="" onerror="this.remove()">` : '';

        //El texto solo se escribe si el producto lo tiene
        const texto = p.descripcion ? `<p>${p.descripcion}</p>` : '';

        html += `<div class="tarjeta" onclick="pintarDetalles('${p.refProducto}')">${imagen}${texto}</div>`;
    });
    html += `</div>`;

    document.getElementById('contenido').innerHTML = html;
    
}

//Pintar detalles del producto
async function pintarDetalles(referencia) {

    producto = await getProducto(referencia);

    // sacamos los codigos de los articulos de la refArticulosHijos
    const codigos = Object.keys(producto.refArticulosHijos || {});

    //pide a la API los datos de cada código
    articulos = await Promise.all(codigos.map(codigo => getArticulo(codigo)));

    // Si no hay artículos
    if (articulos.length === 0) {
        document.getElementById('contenido').innerHTML = `<div class="sin-articulos"><h3>${producto.titulo}</h3><p>No hay artículos disponibles para este producto.</p>
        </div>
        `;
        return;
    }

    // Color inicial: el primero del producto
    colorActual = producto.colores && producto.colores.length > 0
        ? producto.colores[0].refColor
        : '';

    // Al principio no hay talla elegida
    tallaActual = '';

    mostrar();
}

//Buscar un artículo
function buscarArticulo(refColor, refTalla) {
    return articulos.find(a => a.refColor === refColor && a.refTalla === refTalla);
}

//Dibujar la ficha
function mostrar() {
    const colores = producto.colores || [];

    //foto del color elegido. Si no hay foto, no se escribe nada
    let foto = '';
    const colorObj = colores.find(c => c.refColor === colorActual);
    if (colorObj && colorObj.imagenes && colorObj.imagenes["1"]) {
        // onerror quita la imagen si no se puede cargar
        foto = `<img class="detalle-foto" src="${colorObj.imagenes["1"].url_med}" onerror="this.remove()">`;
    }

    //Boton para cada color
    let botonesColor = '';
    colores.forEach(c => {
        const clase = c.refColor === colorActual ? 'activo' : '';
        botonesColor += `<button class="${clase}" onclick="cambiarColor('${c.refColor}')">${quitarNumero(c.descColor)}</button>`;
    });

    //Boton para cada talla
    let botonesTalla = '';
    producto.tallas.forEach(t => {
        const clase = t.refTalla === tallaActual ? 'activo' : '';
        const existe = buscarArticulo(colorActual, t.refTalla);
        //Si no hay lo desactiva
        const desactivado = existe ? '' : 'disabled';
        botonesTalla += `<button class="${clase}" ${desactivado} onclick="cambiarTalla('${t.refTalla}')">${t.descTalla}</button>`;
    });

    //Precio y boton del carrito
    const articulo = buscarArticulo(colorActual, tallaActual);

    let precio = 'Elige color y talla';
    let botonCarrito = '<button class="boton-anadir" disabled>Elige color y talla</button>';

    if (articulo) {
        precio = articulo.pvp + ' €';
        botonCarrito = '<button class="boton-anadir" onclick="anadirAlCarrito()">Añadir al carrito</button>';
    }

    //El título solo se escribe si el producto lo tiene
    let titulo = '';
    if (producto.titulo) {
        titulo = `<h3 class="detalle-titulo">${producto.titulo}</h3>`;
    }

    document.getElementById('contenido').innerHTML = `
        <div class="detalle">
            <div class="detalle-galeria">${foto}</div>
            <div class="detalle-info">
                ${titulo}

                <p class="etiqueta">Colores</p>
                <div class="opciones">${botonesColor}</div>

                <p class="etiqueta">Tallas</p>
                <div class="opciones">${botonesTalla}</div>

                <div class="precio-fila">
                    <div class="precio-grande">${precio}</div>
                    ${botonCarrito}
                </div>
            </div>
        </div>
    `;
}

function cambiarColor(refColor) {
    colorActual = refColor;

    // Si la talla elegida no existe en el nuevo color, la quitamos
    if (!buscarArticulo(colorActual, tallaActual)) {
        tallaActual = '';
    }

    mostrar();
}

function cambiarTalla(refTalla) {
    tallaActual = refTalla;
    mostrar();
}
    
