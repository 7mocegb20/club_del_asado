function cargarProductos() {
  let productos = JSON.parse(localStorage.getItem("productos")) || [];
  let tabla = $('#tablaProductos tbody');
  tabla.empty();
  productos.forEach((producto, index) => {
    tabla.append(`<tr>
      <td>${producto}</td>
      <td>
        <button class="editar" data-index="${index}">Editar</button>
        <button class="eliminar" data-index="${index}">Eliminar</button>
      </td>
    </tr>`);
  });
}

$(document).ready(function () {
  cargarProductos();

  $('#agregarProducto').click(function () {
    let producto = $('#nuevoProducto').val().trim();
    if (producto) {
      let productos = JSON.parse(localStorage.getItem("productos")) || [];
      productos.push(producto);
      localStorage.setItem("productos", JSON.stringify(productos));
      $('#nuevoProducto').val("");
      cargarProductos();
    }
  });

  $(document).on('click', '.eliminar', function () {
    let index = $(this).data('index');
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    productos.splice(index, 1);
    localStorage.setItem("productos", JSON.stringify(productos));
    cargarProductos();
  });

  $(document).on('click', '.editar', function () {
    let index = $(this).data('index');
    let nuevoNombre = prompt("Editar nombre del producto:");
    if (nuevoNombre) {
      let productos = JSON.parse(localStorage.getItem("productos")) || [];
      productos[index] = nuevoNombre;
      localStorage.setItem("productos", JSON.stringify(productos));
      cargarProductos();
    }
  });
});
