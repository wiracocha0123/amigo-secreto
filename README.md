# Amigo Secreto - Aplicación de Sorteo

## Descripción
Amigo Secreto es una aplicación web que permite a los usuarios agregar nombres de amigos a una lista y luego realizar un sorteo aleatorio para determinar quién será el "amigo secreto". Esta aplicación está diseñada para ser sencilla y práctica, ideal para usar en reuniones de amigos, trabajo o eventos familiares.

El usuario puede ingresar los nombres de los participantes, visualizarlos en una lista y, al final, hacer clic en un botón para realizar el sorteo y conocer al "amigo secreto".

## Funcionalidades
- **Agregar nombres**: Los usuarios pueden escribir el nombre de un amigo en un campo de texto y hacer clic en el botón "Adicionar" para añadirlo a la lista visible en la página.
- **Validar entrada**: Si el campo de texto está vacío, la aplicación mostrará una alerta pidiendo al usuario que ingrese un nombre válido.
- **Visualizar la lista de amigos**: Los nombres ingresados se muestran en una lista dinámica debajo del campo de texto, actualizándose cada vez que se agrega un nuevo nombre. La lista permite eliminar elementos de manera individual.
- **Sorteo aleatorio**: Al hacer clic en el botón "Sortear Amigo", un nombre es seleccionado aleatoriamente de la lista y se muestra de forma destacada como el "amigo secreto".

## Tecnologías utilizadas
- **HTML5**: Estructura básica de la aplicación.
- **CSS3**: Estilización de la aplicación para mejorar la experiencia del usuario.
- **JavaScript**: Lógica de la aplicación, incluyendo la gestión de la lista de amigos y el sorteo aleatorio.

## Instalación
Para probar la aplicación en tu propio entorno, sigue estos pasos:

1. Clona este repositorio en tu máquina local:
   ```bash
   git clone https://github.com/tuusuario/amigo-secreto.git
   ```
2. Abre el archivo `index.html` en tu navegador.

> No requiere instalación de dependencias ni servidor; todo funciona en el navegador.

## Estructura del Proyecto
```
/amigo-secreto
  ├── index.html         # Página principal
  ├── style.css          # Estilos de la aplicación
  ├── app.js             # Lógica JavaScript
  └── README.md          # Este archivo
```

## Cómo funciona
1. **Agregar nombres**
   - El usuario puede ingresar el nombre de un amigo en el campo de texto y hacer clic en "Adicionar".
   - Si el campo está vacío, aparecerá un mensaje de alerta pidiendo un nombre válido.
   - El nombre se agrega a un arreglo de amigos y la lista en la página se actualiza para mostrar los nombres ingresados.

2. **Mostrar la lista de amigos**
   - Los nombres agregados se muestran en una lista, actualizada cada vez que se añade un nuevo nombre. También puedes eliminar nombres individuales.

3. **Realizar el sorteo**
   - Al hacer clic en el botón "Sortear Amigo", la aplicación selecciona un nombre aleatorio de la lista y lo muestra como el "amigo secreto".
   - Si no hay amigos en la lista, se mostrará una alerta pidiendo que agregues nombres primero.

## Código de ejemplo
A continuación se muestra un ejemplo simplificado acorde a esta implementación:

```javascript
// Array global
let amigos = [];

// Agregar amigos
function agregarAmigo() {
  const input = document.getElementById('amigo');
  const nombre = input.value.trim();

  if (nombre === '') {
    alert('Por favor, inserte un nombre.');
    return;
  }

  amigos.push(nombre);
  input.value = '';
  actualizarListaAmigos();
}

// Actualizar la lista en pantalla
function actualizarListaAmigos() {
  const lista = document.getElementById('listaAmigos');
  lista.innerHTML = '';

  amigos.forEach((amigo, idx) => {
    const li = document.createElement('li');
    li.textContent = amigo;
    lista.appendChild(li);
  });
}

// Realizar el sorteo
function sortearAmigo() {
  if (amigos.length === 0) {
    alert('Por favor, ingrese al menos un nombre.');
    return;
  }
  const indiceAleatorio = Math.floor(Math.random() * amigos.length);
  const amigoSecreto = amigos[indiceAleatorio];
  document.getElementById('resultado').innerHTML = `¡El amigo secreto es: ${amigoSecreto}!`;
}
```

> Nota: En el proyecto actual, la interfaz incluye una lista mejorada con avatar de iniciales y un diseño más atractivo, además de una tarjeta estilizada para mostrar el resultado del sorteo.

## Capturas de pantalla
Guarda tus capturas en `assets/screenshots/` y usa estos nombres de archivo sugeridos. Si no existe la carpeta `screenshots`, créala dentro de `assets/`.

- Pantalla principal (sin amigos):
  
  ![Pantalla principal](assets/screenshots/01-home-empty.png)

- Lista con amigos agregados:
  
  ![Lista con amigos](assets/screenshots/02-list-with-friends.png)

- Resultado del sorteo (tarjeta):
  
  ![Resultado del sorteo](assets/screenshots/03-draw-result.png)

Sugerencia: en Windows puedes usar `Win + Shift + S` para tomar capturas rápidas.

## Roadmap
- Prevenir duplicados al agregar nombres y opción para normalizar mayúsculas/minúsculas.
- Persistir la lista en `localStorage` para recordar los nombres al recargar.
- Botón "Volver a sortear" sin perder la lista de amigos.
- Animación de confeti al mostrar el resultado del sorteo.
- Opción para eliminar automáticamente al amigo sorteado de la lista.
- Importar/Exportar lista (CSV/JSON) para reutilizar en otros eventos.
- Modo oscuro (dark mode) con toggle.
- Accesibilidad (roles ARIA, navegación con teclado, foco visible mejorado).
- Internacionalización (ES/EN) y textos configurables.
- Pruebas unitarias de la lógica (por ejemplo, con Jest).
- Despliegue en GitHub Pages/Netlify con guía paso a paso.

## Contribución
¡Las contribuciones son bienvenidas! Si deseas mejorar este proyecto, puedes seguir estos pasos:
1. Haz un fork de este repositorio.
2. Crea una nueva rama:
   ```bash
   git checkout -b mejora-funcionalidad
   ```
3. Realiza tus cambios y haz commit:
   ```bash
   git commit -am "Agrega nueva funcionalidad"
   ```
4. Haz push a tu rama:
   ```bash
   git push origin mejora-funcionalidad
   ```
5. Abre un Pull Request.

## Licencia
Este proyecto está bajo la **Licencia MIT**.
