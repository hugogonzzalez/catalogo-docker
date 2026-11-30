const BASE = 'https://www.es-tela.com/api/?r=';
const CLI = '003328';
const API_KEY = '453971e94725572b4d171a6805d1fb95';

    async function llamarAPI(ruta) {
        const url = BASE + ruta + '&cli=' + CLI + '&apikey=' + API_KEY;
        const respuesta = await fetch(url); //envia peticion a la api
        return respuesta.json();
    }

    async function getFamilias(){
        return llamarAPI('es/familias');
    }

    async function getProductosSubfamilias(codigo){
        return llamarAPI('es/productosEnSubfamilia/' + codigo); // Une la ruta fija con el codigo
    }

    async function getProducto(referencia) {
    return llamarAPI('es/producto/' + referencia);
    }

    async function getArticulo(codigo) {
    return llamarAPI('es/articulo/' + codigo);
    }

    function quitarNumero(texto) {
    return texto.replace(/^\s*[A-Za-z]?\d+\s*-?\s*/, '');
}

    // Pedir familias y mostrar en cons
    // getFamilias().then(datos => {
    //     console.log(datos);
    // });

    //getArticulo('11004').then(a => console.log(a.pvp, a.descColor, a.descTalla));