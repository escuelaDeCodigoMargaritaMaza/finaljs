// Esperamos a que todo el DOM (HTML) esté completamente cargado
document.addEventListener('DOMContentLoaded', () => {
    
    // Seleccionamos los elementos del HTML que vamos a necesitar
    const form = document.getElementById('user-form');
    const userList = document.querySelector('.user-list');

    // Escuchamos el evento 'submit' (cuando se envía el formulario)
    form.addEventListener('submit', (evento) => {
        // Evitamos que la página se recargue al enviar el formulario
        evento.preventDefault();

        // Obtenemos los valores que el usuario escribió en los inputs
        const nombre = document.getElementById('nombre').value;
        const email = document.getElementById('email').value;
        const edad = document.getElementById('edad').value;

        // Creamos el contenedor para el nuevo usuario (un elemento div)
        const userItem = document.createElement('div');
        userItem.classList.add('user-item');

        // Insertamos la estructura HTML interna con los datos dinámicos
        userItem.innerHTML = `
            <span class="user-info">
                <span class="user-name">${nombre}</span>
                <span class="user-email-age"> ${email} Edad: ${edad} años</span>
            </span>
            <button class="delete-btn">&times;</button>
        `;

        // Añadimos el nuevo usuario a la lista existente en pantalla
        userList.appendChild(userItem);

        // Limpiamos el formulario para que quede vacío para el siguiente registro
        form.reset();

        // Añadimos la funcionalidad de borrar a la 'X' de este nuevo usuario
        const deleteBtn = userItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => {
            userItem.remove();
        });
    });

    // Opcional: Añadir funcionalidad de borrado también a los usuarios que ya existían por defecto en el HTML
    const existingButtons = document.querySelectorAll('.delete-btn');
    existingButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.target.closest('.user-item').remove();
        });
    });
});