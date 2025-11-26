// Script de bienvenida - Interacciones mejoradas
document.addEventListener('DOMContentLoaded', function() {
    console.log('Script de bienvenida cargado correctamente');
    
    // Verificar si ya se mostró el nombre anteriormente
    function yaTieneNombre() {
        return localStorage.getItem('nombreUsuario') !== null;
    }
    
    // Obtener el nombre guardado
    function obtenerNombreGuardado() {
        return localStorage.getItem('nombreUsuario') || 'Visitante';
    }
    
    // Guardar el nombre en localStorage
    function guardarNombre(nombre) {
        if (nombre && nombre.trim() !== '') {
            localStorage.setItem('nombreUsuario', nombre);
        }
    }
    
    // c. Preguntar al usuario por su nombre y apellido (solo la primera vez)
    function solicitarNombre() {
        if (!yaTieneNombre()) {
            let nombreCompleto = prompt('Por favor, ingresa tu nombre y apellido:');
            if (nombreCompleto && nombreCompleto.trim() !== '') {
                guardarNombre(nombreCompleto);
                // d. Dar la bienvenida al usuario ingresado
                alert(`¡Bienvenido/a, ${nombreCompleto}! Esperamos que disfrutes de nuestra página.`);
            } else {
                guardarNombre('Visitante');
                alert('¡Bienvenido/a visitante! Esperamos que disfrutes de nuestra página.');
            }
        }
    }
    
    // e. El nombre ingresado debe aparecer en la pagina
    function mostrarNombreEnPagina() {
        const userNameDisplay = document.getElementById('user-name-display');
        const welcomeMessage = document.getElementById('welcome-message');
        const nombre = obtenerNombreGuardado();
        
        if (userNameDisplay && welcomeMessage) {
            if (nombre !== 'Visitante') {
                userNameDisplay.innerHTML = `
                    <span class="user-name">${nombre}</span>
                    <p class="page-description">Explora nuestras secciones multimedia y menús interactivos. 
                    Esta plataforma te permite acceder a diferentes tipos de contenido organizado de manera intuitiva.</p>
                `;
                welcomeMessage.textContent = `¡Bienvenido/a, ${nombre.split(' ')[0]}!`;
            } else {
                userNameDisplay.innerHTML = `
                    <span class="user-name">Visitante</span>
                    <p class="page-description">Explora nuestras secciones multimedia y menús interactivos. 
                    Esta plataforma te permite acceder a diferentes tipos de contenido organizado de manera intuitiva.</p>
                `;
                welcomeMessage.textContent = '¡Bienvenido/a!';
            }
        }
    }
    
    // Ejecutar todas las interacciones
    function ejecutarInteracciones() {
        // Solo preguntar el nombre la primera vez
        solicitarNombre();
        
        // Mostrar nombre en página (siempre)
        mostrarNombreEnPagina();
    }
    
    // Ejecutar las interacciones
    ejecutarInteracciones();
});