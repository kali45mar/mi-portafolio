function calcularEdad(fechaNacimiento) {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    const mes = hoy.getMonth() - nacimiento.getMonth();

    // Ajuste si aún no cumple años este año
    if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
        edad--;
    }

    return edad;
}

// 👉 CAMBIA ESTA FECHA POR LA TUYA REAL
const fechaNacimiento = "2004-03-02";

const edad = calcularEdad(fechaNacimiento);

// Mostrar en pantalla
document.getElementById("edad").textContent = 
    edad + " AÑOS (born " + fechaNacimiento.split("-")[0] + ")";
