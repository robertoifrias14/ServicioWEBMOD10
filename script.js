async function validarCedula() {
  const cedula = document.getElementById("cedula").value.trim();

  if (!cedula) {
    mostrarResultado("Ingrese una cédula", false);
    return;
  }

  try {
    const respuesta = await fetch(`http://localhost:3000/validar/${cedula}`);
    const datos = await respuesta.json();

    mostrarResultado(datos.mensaje, datos.valido);

  } catch (error) {
    mostrarResultado("Error al conectar con el servicio web", false);
  }
}

function mostrarResultado(mensaje, esCorrecta) {
  const div = document.getElementById("resultado");
  div.textContent = mensaje;
  div.className = esCorrecta ? "correcta" : "incorrecta";
}