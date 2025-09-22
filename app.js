// Array para almacenar los nombres de los amigos
let amigos = [];

// Función para agregar un amigo a la lista
function agregarAmigo() {
    // Obtener el valor del campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre válido.');
        return; // Salir de la función si no hay nombre
    }
    
    // Agregar el nombre al array
    amigos.push(nombreAmigo);
    
    // Limpiar el campo de entrada
    inputAmigo.value = '';
    
    // Actualizar la lista de amigos mostrada
    actualizarListaAmigos();
}

// Obtener iniciales para el avatar a partir del nombre
function obtenerIniciales(nombre) {
    if (!nombre) return '';
    const partes = nombre.trim().split(/\s+/);
    const primera = partes[0]?.charAt(0) || '';
    const segunda = partes[1]?.charAt(0) || '';
    return (primera + segunda).toUpperCase();
}

// Función para actualizar la lista de amigos en la interfaz
function actualizarListaAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpiar la lista actual
    listaAmigos.innerHTML = '';

    // Mostrar estado vacío si no hay amigos
    if (amigos.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'empty-state';
        empty.innerHTML = '<span>No hay amigos agregados aún. ¡Agrega el primero!</span>';
        listaAmigos.appendChild(empty);
        // También limpiar resultado
        const resultado = document.getElementById('resultado');
        resultado.innerHTML = '';
        return;
    }
    
    // Agregar cada amigo a la lista con mejor apariencia
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.className = 'friend-item' + (index % 2 === 1 ? ' alt' : '');

        const iniciales = obtenerIniciales(amigo);

        li.innerHTML = `
            <div class="friend-left">
                <div class="avatar" aria-hidden="true">${iniciales}</div>
                <span class="friend-name-item">${amigo}</span>
            </div>
            <button class="delete-button" aria-label="Eliminar ${amigo}" title="Eliminar">×</button>
        `;

        // Asignar evento al botón eliminar
        li.querySelector('.delete-button').onclick = () => eliminarAmigo(index);

        listaAmigos.appendChild(li);
    });
}

// Función para eliminar un amigo de la lista
function eliminarAmigo(index) {
    amigos.splice(index, 1);
    actualizarListaAmigos();
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    // Verificar que haya amigos en la lista
    if (amigos.length === 0) {
        alert('Por favor, agregue al menos un amigo a la lista.');
        return;
    }
    
    // Seleccionar un amigo aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    const amigoSeleccionado = amigos[indiceAleatorio];
    
    // Mostrar el resultado (tarjeta con mejor apariencia)
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `
        <li class="result-card animate-in">
            <div class="result-badge" aria-hidden="true">🎉</div>
            <div class="result-content">
                <div class="result-title">¡Tenemos un amigo secreto!</div>
                <div class="result-name">${amigoSeleccionado}</div>
            </div>
        </li>`;
    
    // Hacer scroll al resultado
    resultado.scrollIntoView({ behavior: 'smooth' });
}

// Permitir agregar amigos presionando Enter
document.getElementById('amigo').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarAmigo();
    }
});
