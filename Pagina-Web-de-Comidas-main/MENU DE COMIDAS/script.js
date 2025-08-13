document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    const categorias = document.querySelectorAll('.categoria-btn');
    const platos = document.querySelectorAll('.plato');
    const itemsPedido = document.querySelector('.items-pedido');
    const totalSpan = document.getElementById('total');
    let total = 0;

    // Manejador de categorías
    categorias.forEach(categoria => {
        categoria.addEventListener('click', () => {
            // Remover clase active de todos los botones
            categorias.forEach(c => c.classList.remove('active'));
            // Agregar clase active al botón clickeado
            categoria.classList.add('active');
            
            const categoriaSeleccionada = categoria.getAttribute('data-categoria');
            
            // Mostrar/ocultar platos según la categoría
            platos.forEach(plato => {
                if (plato.getAttribute('data-categoria') === categoriaSeleccionada) {
                    plato.style.display = 'flex';
                } else {
                    plato.style.display = 'none';
                }
            });
        });
    });

    // Función para agregar items al pedido
    function agregarAlPedido(nombre, precio) {
        // Buscar si el item ya existe
        const itemExistente = Array.from(itemsPedido.children).find(
            item => item.querySelector('.item-nombre').textContent === nombre
        );

        if (itemExistente) {
            // Si el item existe, incrementar la cantidad
            const cantidadElement = itemExistente.querySelector('.item-cantidad');
            const cantidad = parseInt(cantidadElement.textContent.replace('x', '')) + 1;
            cantidadElement.textContent = `x${cantidad}`;
            total += precio;
            totalSpan.textContent = `Bs. ${total.toFixed(2)}`;
        } else {
            // Si el item no existe, crear uno nuevo
            const item = document.createElement('div');
            item.className = 'item-pedido';
            item.innerHTML = `
                <span class="item-nombre">${nombre}</span>
                <div class="item-acciones">
                    <span class="item-cantidad">x1</span>
                    <span class="item-precio">Bs. ${precio.toFixed(2)}</span>
                    <button class="btn-eliminar">×</button>
                </div>
            `;

            // Agregar el item al contenedor
            itemsPedido.appendChild(item);
            
            // Actualizar el total
            total += precio;
            totalSpan.textContent = `Bs. ${total.toFixed(2)}`;

            // Botón para eliminar item
            const btnEliminar = item.querySelector('.btn-eliminar');
            btnEliminar.addEventListener('click', () => {
                const cantidad = parseInt(item.querySelector('.item-cantidad').textContent.replace('x', ''));
                total -= precio * cantidad;
                totalSpan.textContent = `Bs. ${total.toFixed(2)}`;
                item.remove();
            });
        }
    }

    // Agregar event listeners a los botones de ordenar
    document.querySelectorAll('.btn-ordenar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plato = e.target.closest('.plato');
            const nombre = plato.querySelector('h3').textContent;
            const precio = parseFloat(plato.querySelector('.plato--info p').textContent.replace('Bs. ', ''));
            agregarAlPedido(nombre, precio);
        });
    });

    // Botón de limpiar pedido
    document.querySelector('.btn-limpiar').addEventListener('click', () => {
        itemsPedido.innerHTML = '';
        total = 0;
        totalSpan.textContent = 'Bs. 0.00';
        alert('Pedido eliminado');
    });

    // Botón de pagar
    document.querySelector('.btn-pagar').addEventListener('click', () => {
        if (total === 0) {
            alert('No hay items en el pedido');
            return;
        }

        const confirmacion = confirm(`Total a pagar: Bs. ${total.toFixed(2)}\n¿Desea confirmar el pago?`);
        if (confirmacion) {
            itemsPedido.innerHTML = '';
            total = 0;
            totalSpan.textContent = 'Bs. 0.00';
            alert('¡Gracias por su compra!');
        }
    });

    // Botones de retirar platos individuales
    document.querySelectorAll('.btn-retirar').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const plato = e.target.closest('.plato');
            const nombre = plato.querySelector('h3').textContent;
            
            // Buscar y eliminar el item del pedido si existe
            const items = itemsPedido.querySelectorAll('.item-pedido');
            items.forEach(item => {
                if (item.querySelector('.item-nombre').textContent === nombre) {
                    const cantidad = parseInt(item.querySelector('.item-cantidad').textContent.replace('x', ''));
                    const precio = parseFloat(item.querySelector('.item-precio').textContent.replace('Bs. ', ''));
                    item.remove();
                    total -= precio * cantidad;
                    totalSpan.textContent = `Bs. ${total.toFixed(2)}`;
                }
            });
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const btnExplorar = document.querySelector('.btn-explorar');
    if (btnExplorar) {
        btnExplorar.addEventListener('click', () => {
            window.location.href = 'menu.html';
        });
    }
});
