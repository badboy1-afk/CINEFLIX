// --- VARIABLES GLOBALES ---
var listaPeliculas = [];
var listaUsuarios = [];
var usuarioActual = null;
var idParaEditar = null;

// 1. CARGA DE DATOS (LocalStorage)
if (localStorage.getItem('peliculas') == null) {
    listaPeliculas = [
        { id: 1, titulo: "Inception", genero: "Ciencia Ficción", director: "Christopher Nolan", ano: 2010, calificacion: 8.8, descripcion: "Un ladrón de sueños...", imagen: "https://image.tmdb.org/t/p/w500/edv5CZvncB09mUnDu9QC67QUBJu.jpg" },
        { id: 2, titulo: "The Dark Knight", genero: "Acción", director: "Christopher Nolan", ano: 2008, calificacion: 9.0, descripcion: "Batman contra el Joker...", imagen: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDr9p1mGvwe9PMKrcrW.jpg" }
    ];
} else {
    listaPeliculas = JSON.parse(localStorage.getItem('peliculas'));
}

if (localStorage.getItem('usuarios') == null) {
    listaUsuarios = [{ user: "admin", pass: "admin123", nombre: "Administrador" }];
} else {
    listaUsuarios = JSON.parse(localStorage.getItem('usuarios'));
}

// --- 2. FUNCIÓN PARA EL SLIDER (PELÍCULAS RECIENTES) ---
function mostrarSlider() {
    var carrusel = document.getElementById('carouselMovies');
    if (!carrusel) return; 
    
    carrusel.innerHTML = ""; 

    for (var i = 0; i < listaPeliculas.length; i++) {
        var p = listaPeliculas[i];
        var fotoHTML = '<div style="flex: 0 0 auto; margin-right: 15px;">';
        fotoHTML += '<img src="' + p.imagen + '" alt="' + p.titulo + '" style="width:160px; height:240px; object-fit:cover; border-radius:10px; box-shadow: 0 4px 8px rgba(0,0,0,0.2);">';
        fotoHTML += '</div>';
        carrusel.innerHTML += fotoHTML;
    }
}

// --- 3. FUNCIÓN PARA TODAS LAS PELÍCULAS (ABAJO) ---
function mostrarPeliculas(arreglo) {
    var contenedor = document.getElementById('gridPeliculas');
    if (!contenedor) return;
    
    contenedor.innerHTML = ""; 

    for (var i = 0; i < arreglo.length; i++) {
        var p = arreglo[i];
        
        var cardHTML = '<div class="col-12 col-sm-6 col-lg-3 mb-4">';
        cardHTML += '<div class="card h-100 shadow-sm">';
        cardHTML += '<img src="' + p.imagen + '" class="card-img-top" style="height:300px; object-fit:cover;">';
        cardHTML += '<div class="card-body">';
        cardHTML += '<h5 class="card-title">' + p.titulo + '</h5>';
        cardHTML += '<p class="badge bg-primary">' + p.genero + '</p>';
        cardHTML += '<div class="mt-2">';
        cardHTML += '<button class="btn btn-sm btn-info" onclick="verDetalles(' + p.id + ')">Detalles</button> ';
        cardHTML += '<button class="btn btn-sm btn-warning" onclick="editarPelicula(' + p.id + ')">Editar</button> ';
        cardHTML += '<button class="btn btn-sm btn-danger" onclick="borrarPelicula(' + p.id + ')">Eliminar</button>';
        cardHTML += '</div></div></div></div>';
        
        contenedor.innerHTML += cardHTML;
    }
}

// --- 4. SISTEMA DE LOGIN Y REGISTRO ---
document.getElementById('formLogin').onsubmit = function(e) {
    e.preventDefault();
    var u = document.getElementById('inputUser').value;
    var p = document.getElementById('inputPassword').value;

    var encontrado = false;
    for (var i = 0; i < listaUsuarios.length; i++) {
        if (listaUsuarios[i].user == u && listaUsuarios[i].pass == p) {
            usuarioActual = listaUsuarios[i];
            encontrado = true;
            break;
        }
    }

    if (encontrado) {
        sessionStorage.setItem('sesion', JSON.stringify(usuarioActual));
        entrarAlSistema();
    } else {
        alert("Usuario o contraseña incorrectos");
    }
};

document.getElementById('formRegistro').onsubmit = function(e) {
    e.preventDefault();
    var pass1 = document.getElementById('inputPasswordReg').value;
    var pass2 = document.getElementById('inputConfirmPassword').value;

    if (pass1 != pass2) {
        alert("Las claves no coinciden");
        return;
    }

    var nuevo = {
        nombre: document.getElementById('inputNombre').value,
        user: document.getElementById('inputUserReg').value,
        pass: pass1
    };

    listaUsuarios.push(nuevo);
    localStorage.setItem('usuarios', JSON.stringify(listaUsuarios));
    alert("¡Registro exitoso!");
    location.reload(); 
};

// --- 5. CRUD (GUARDAR, EDITAR, BORRAR) ---
document.getElementById('btnGuardarPelicula').onclick = function() {
    var peli = {
        id: idParaEditar || Date.now(),
        titulo: document.getElementById('inputTitulo').value,
        genero: document.getElementById('inputGenero').value,
        director: document.getElementById('inputDirector').value,
        ano: document.getElementById('inputAno').value,
        calificacion: document.getElementById('inputCalificacion').value,
        descripcion: document.getElementById('inputDescripcion').value,
        imagen: document.getElementById('inputImagen').value
    };

    if (idParaEditar == null) {
        listaPeliculas.push(peli);
    } else {
        for (var i = 0; i < listaPeliculas.length; i++) {
            if (listaPeliculas[i].id == idParaEditar) {
                listaPeliculas[i] = peli;
                break;
            }
        }
        idParaEditar = null;
    }

    localStorage.setItem('peliculas', JSON.stringify(listaPeliculas));
    location.reload(); 
};

window.borrarPelicula = function(id) {
    if (confirm("¿Borrar esta película?")) {
        var nuevaLista = [];
        for (var i = 0; i < listaPeliculas.length; i++) {
            if (listaPeliculas[i].id != id) {
                nuevaLista.push(listaPeliculas[i]);
            }
        }
        listaPeliculas = nuevaLista;
        localStorage.setItem('peliculas', JSON.stringify(listaPeliculas));
        mostrarPeliculas(listaPeliculas);
        mostrarSlider();
    }
};

window.editarPelicula = function(id) {
    idParaEditar = id;
    var p;
    for (var i = 0; i < listaPeliculas.length; i++) {
        if (listaPeliculas[i].id == id) {
            p = listaPeliculas[i];
            break;
        }
    }
    document.getElementById('inputTitulo').value = p.titulo;
    document.getElementById('inputGenero').value = p.genero;
    document.getElementById('inputDirector').value = p.director;
    document.getElementById('inputAno').value = p.ano;
    document.getElementById('inputCalificacion').value = p.calificacion;
    document.getElementById('inputDescripcion').value = p.descripcion;
    document.getElementById('inputImagen').value = p.imagen;
    
    var modal = new bootstrap.Modal(document.getElementById('modalPelicula'));
    modal.show();
};

// --- FUNCIÓN DE DETALLES CORREGIDA ---
window.verDetalles = function(id) {
    var p;
    for (var i = 0; i < listaPeliculas.length; i++) {
        if (listaPeliculas[i].id == id) {
            p = listaPeliculas[i];
            break;
        }
    }

    if (p) {
        // Llenamos los campos básicos
        document.getElementById('detallesTitulo').innerText = p.titulo;
        document.getElementById('detallesImagen').src = p.imagen;
        document.getElementById('detallesDescripcion').innerText = p.descripcion;

        // LLENAMOS LA INFORMACIÓN QUE TE FALTABA (Asegúrate de tener estos IDs en tu HTML)
        document.getElementById('detallesGenero').innerText = p.genero;
        document.getElementById('detallesDirector').innerText = p.director;
        document.getElementById('detallesAno').innerText = p.ano;
        document.getElementById('detallesCalificacion').innerText = p.calificacion;

        // Mostramos el modal
        var modal = new bootstrap.Modal(document.getElementById('modalDetalles'));
        modal.show();
    }
};

// --- 6. FILTRO COMBINADO ---
function filtrarTodo() {
    var buscarNombre = document.getElementById('inputBuscar').value.toLowerCase();
    var buscarGenero = document.getElementById('selectGenero').value;
    var filtrados = [];
    
    for (var i = 0; i < listaPeliculas.length; i++) {
        var p = listaPeliculas[i];
        var coincideNombre = p.titulo.toLowerCase().indexOf(buscarNombre) > -1;
        var coincideGenero = (buscarGenero == "" || p.genero == buscarGenero);

        if (coincideNombre && coincideGenero) {
            filtrados.push(p);
        }
    }
    mostrarPeliculas(filtrados);
}

document.getElementById('inputBuscar').onkeyup = filtrarTodo;
document.getElementById('selectGenero').onchange = filtrarTodo;

// --- 7. LÓGICA DEL SLIDER ---
window.scrollSlider = function(direccion) {
    var carrusel = document.getElementById('carouselMovies');
    var distancia = 300; 
    if (direccion == 1) {
        carrusel.scrollLeft += distancia;
    } else {
        carrusel.scrollLeft -= distancia;
    }
};

// --- 8. INICIO DE SESIÓN ---
function entrarAlSistema() {
    document.getElementById('loginSection').style.display = "none";
    document.getElementById('mainContent').style.display = "block";
    document.getElementById('btnLogout').style.display = "block";
    document.getElementById('btnAgregar').style.display = "block";
    document.getElementById('btnLogin').style.display = "none";
    
    mostrarPeliculas(listaPeliculas);
    mostrarSlider();
}

if (sessionStorage.getItem('sesion') != null) {
    entrarAlSistema();
}

document.getElementById('btnLogout').onclick = function() {
    sessionStorage.clear();
    location.reload();
};