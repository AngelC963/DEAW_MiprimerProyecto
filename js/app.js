
function validarFormulario() {
    const nombre = document.getElementById('nombre').value.trim();
    const apellidos = document.getElementById('apellidos').value.trim();
    const correo = document.getElementById('correo').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const categoria = document.getElementById('categoria').value;
    const monto = document.getElementById('monto').value;

    if (nombre.length < 2) {
        alert('El nombre debe tener al menos 2 caracteres');
        return false;
    }

    if (apellidos.length < 2) {
        alert('Los apellidos deben tener al menos 2 caracteres');
        return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(correo)) {
        alert('Por favor, ingrese un correo electrónico válido');
        return false;
    }

    const telefonoRegex = /^[0-9]{9}$/;
    if (!telefonoRegex.test(telefono)) {
        alert('El teléfono debe tener 9 dígitos');
        return false;
    }

    if (categoria === '') {
        alert('Por favor, seleccione una categoría');
        return false;
    }

    if (isNaN(monto) || monto < 0) {
        alert('El monto debe ser mayor a 0');
        return false;
    }

    alert('Formulario enviado correctamente');
    return true;
}

