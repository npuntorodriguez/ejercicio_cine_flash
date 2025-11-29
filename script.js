document.addEventListener('DOMContentLoaded', function() {
    // Obtener el modal
    var modal = document.getElementById('miModal');

    // Obtener todos los botones que abren el modal (por su clase)
    var abrirModalBtns = document.querySelectorAll('.abrir-modal-pelicula');

    // Obtener el elemento <span> que cierra el modal
    var span = document.getElementsByClassName('close-button')[0];

    // Obtener el botón de cancelar dentro del formulario
    var cancelarBtn = document.getElementById('cancelarFormularioModal');

    // Obtener el campo de la película en el formulario (si lo quieres limpiar, aunque el usuario lo rellenará)
    var peliculaInput = document.getElementById('pelicula');

    // Asignar el evento a cada botón "Reservar" de las películas
    abrirModalBtns.forEach(function(btn) {
        btn.onclick = function() {
            modal.style.display = 'flex'; // Abre el modal
            // Ya NO se rellena peliculaInput.value con this.dataset.pelicula;
        }
    });

    // Cuando el usuario hace clic en <span> (x), cierra el modal
    span.onclick = function() {
        modal.style.display = 'none';
        // Opcional: Limpiar el formulario al cerrar (especialmente el campo película)
        document.getElementById('reservaEntradasFormInModal').reset();
    }

    // Cuando el usuario hace clic en el botón "Cancelar" dentro del modal, cierra el modal
    cancelarBtn.onclick = function() {
        modal.style.display = 'none';
        // Opcional: Limpiar el formulario al cerrar
        document.getElementById('reservaEntradasFormInModal').reset();
    }

    // Cuando el usuario hace clic fuera del contenido del modal, lo cierra
    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = 'none';
            // Opcional: Limpiar el formulario al cerrar
            document.getElementById('reservaEntradasFormInModal').reset();
        }
    }

    // Manejar el envío del formulario
    var form = document.getElementById('reservaEntradasFormInModal');
    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Previene el envío por defecto del formulario

        // Recopilar los datos del formulario (ahora el campo película lo escribe el usuario)
        const pelicula = peliculaInput.value; 
        const hora = document.getElementById('hora').value;
        const cantidadAsientos = document.getElementById('cantidad-asientos').value;
        const cardNumber = document.getElementById('card-number').value;
        const cardHolder = document.getElementById('card-holder').value;
        const cvv = document.getElementById('cvv').value;

        // Validaciones básicas (puedes añadir más)
        if (!pelicula || !hora || !cantidadAsientos || !cardNumber || !cardHolder || !cvv) {
            alert('Por favor, completa todos los campos del formulario.');
            return;
        }

        console.log('Datos de la reserva:', {
            pelicula,
            hora,
            cantidadAsientos,
            cardNumber,
            cardHolder,
            cvv
        });

        alert(`Reserva de ${cantidadAsientos} entradas para "${pelicula}" a las ${hora} confirmada con éxito (simulado)!`);
        modal.style.display = 'none'; // Cierra el modal después de la "confirmación"
        form.reset(); // Limpia el formulario
    });
});