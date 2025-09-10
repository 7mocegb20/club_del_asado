$(document).ready(function () {
  $('#formContacto').submit(function (e) {
    e.preventDefault();

    let nombre = $('#nombre').val();
    let email = $('#email').val();
    let mensaje = $('#mensaje').val();

    if (nombre && email && mensaje) {
      $('#respuesta').css("color", "green")
        .text("Gracias por contactarnos, " + nombre + ". Te responderemos pronto.");
      $('#formContacto')[0].reset();
    } else {
      $('#respuesta').css("color", "red")
        .text("Por favor, llena todos los campos.");
    }
  });
});
document.getElementById('formContacto').addEventListener('submit', function(e) {
    e.preventDefault(); // Evita que la página se recargue
    const nombre = document.getElementById('nombre').value;
    document.getElementById('respuesta').textContent = `¡Gracias, ${nombre}! Tu mensaje ha sido enviado.`;
    this.reset(); // Limpia el formulario
});
