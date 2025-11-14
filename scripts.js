const btnModoOscuro = document.getElementById('modo-oscuro-btn');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    btnModoOscuro.textContent = '☀';
}

btnModoOscuro.addEventListener('click', () => {
    
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        btnModoOscuro.textContent = '☀';
    } else {
        localStorage.removeItem('theme');
        btnModoOscuro.textContent = '🌙';
    }
});

const formulario = document.getElementById('formulario-contacto');

if (formulario) {
    
    function mostrarError(campo, mensaje) {
        const grupo = campo.parentElement;
        const mensajeError = grupo.querySelector('.error-mensaje');
        
        mensajeError.style.display = 'block';
        mensajeError.textContent = mensaje;
    }

    function limpiarError(campo) {
        const grupo = campo.parentElement;
        const mensajeError = grupo.querySelector('.error-mensaje');
        
        mensajeError.style.display = 'none';
        mensajeError.textContent = '';
    }

    function esEmailValido(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    formulario.addEventListener('submit', function(event) {
        
        event.preventDefault();

        const nombre = document.getElementById('nombre');
        const email = document.getElementById('email');
        const comentarios = document.getElementById('comentarios');

        let esValido = true;

        limpiarError(nombre);
        limpiarError(email);
        limpiarError(comentarios);

        if (nombre.value.trim() === '') {
            mostrarError(nombre, 'El nombre completo es obligatorio.');
            esValido = false;
        }

        if (email.value.trim() === '') {
            mostrarError(email, 'El email es obligatorio.');
            esValido = false;
        } else if (!esEmailValido(email.value.trim())) {
            mostrarError(email, 'Por favor, introduce un email válido.');
            esValido = false;
        }

        if (comentarios.value.trim() === '') {
            mostrarError(comentarios, 'Los comentarios no pueden estar vacíos.');
            esValido = false;
        }

        if (esValido) {
            alert('¡Mensaje enviado exitosamente!');
            
            formulario.reset();
        }
    });
}