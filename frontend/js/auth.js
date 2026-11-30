const SERVIDOR = 'http://localhost:3000';

//Pintar nombre o iniciar sesion
function pintarBarra() {
    const sesion = JSON.parse(localStorage.getItem('sesion')); //Comprueba si hay sesion guardada en localstorage
    const zona = document.getElementById('zona-sesion');
     const botonCarrito = `<button class="navbar-carrito" onclick="abrirCarrito()" title="Ver carrito">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                 stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1"/>
                <circle cx="20" cy="21" r="1"/>
                <path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/>
            </svg>
            <span>${contarCarrito()}</span>
        </button>`;

    if (sesion) {
        zona.innerHTML = `<span class="navbar-saludo">
        <span class="navbar-avatar">${sesion.nombre.charAt(0).toUpperCase()}</span>${sesion.nombre}</span>
        ${botonCarrito}
        <button class="navbar-login" onclick="cerrarSesion()">Cerrar sesión</button>`;
    } else {
        zona.innerHTML = `<button class="navbar-login" onclick="abrirLogin()">Iniciar sesión</button>`;
    }
}

//Recuadro Login
function abrirLogin(){
    document.getElementById('modal-login').classList.remove('oculto');
}

function cerrarLogin(){
    document.getElementById('modal-login').classList.add('oculto');
}

//Recuadro Registrarse
function abrirRegistro(){
    document.getElementById('modal-registro').classList.remove('oculto');
}

function cerrarRegistro(){
    document.getElementById('modal-registro').classList.add('oculto');
}

//Cambiar entre login y registro
function cambiarARegistro(){
    cerrarLogin();
    abrirRegistro();
}

function cambiarALogin(){
    cerrarRegistro();
    abrirLogin();
}


//Registro
async function registrar(){
    const nombre = document.getElementById('registro-nombre').value.trim();
    const email = document.getElementById('registro-email').value.trim();
    const password = document.getElementById('registro-password').value;
    const aviso = document.getElementById('registro-error');

    aviso.textContent = '';

    if (!email.includes('@') || !email.includes('.')) {
        aviso.textContent = 'El email no es válido';
        return;
    }

    const respuesta = await fetch(SERVIDOR + '/registro', {
        method: 'POST', //indica que enviamos datos
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, email, password })
    });

    const datos = await respuesta.json(); //Espera a que el servidor responda 

    
     if (!respuesta.ok) {
        aviso.textContent = datos.error;
        return;
    }

    alert('Cuenta creada. Ahora inicia sesion.');

    cerrarRegistro();
    abrirLogin();
}

//Iniciar Sesion
async function login() {
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    const aviso = document.getElementById('login-error');

    aviso.textContent = '';

    const respuesta = await fetch(SERVIDOR + '/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password})
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        aviso.textContent = datos.error;
        return;
    }

    //Guardar la sesion en localstorage
    localStorage.setItem('sesion', JSON.stringify({ nombre: datos.nombre, email: datos.email }));

    cerrarLogin();
    pintarBarra();
}

function cerrarSesion(){
    localStorage.removeItem('sesion');
    pintarBarra();
}

pintarBarra();