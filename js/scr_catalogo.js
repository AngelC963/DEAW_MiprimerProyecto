async function cargarProductos() {
    try {
        const response = await fetch('js/catalogo/productos.json');

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        const productos = data.productos;

        const contenedor = document.getElementById('productos-container');
        contenedor.innerHTML = ''; // Limpiar el contenedor antes de agregar productos

        productos.forEach(producto => {
            // Validar que el precio exista y sea un número
            const precioFormateado = typeof producto.precio === 'number'
                ? producto.precio.toFixed(2)
                : 'Precio no disponible';

            const productoHTML = `            
                <div class="producto-card">
                    <img src="${producto.imagen || 'img/default.jpg'}" alt="${producto.nombre || 'Producto'}">
                    <h3>${producto.nombre || 'Sin nombre'}</h3>
                    <p>${producto.descripcion || 'Sin descripción'}</p>
                    <p class="precio">S/. ${precioFormateado}</p>
                </div>
            `;
            contenedor.innerHTML += productoHTML;
        });
    } catch (error) {
        console.error('Error al cargar los productos:', error);
        document.getElementById('productos-container').innerHTML = 
            '<p style="color: red; text-align: center;">Error al cargar los productos</p>';
    }
}

document.addEventListener('DOMContentLoaded', cargarProductos);




