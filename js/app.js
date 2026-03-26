document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("formulario-registro");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // evita recarga

    const id = document.getElementById("id_usuario").value;
    const nombre = document.getElementById("nombre").value;
    const apellido = document.getElementById("apellido").value;
    const genero = document.getElementById("genero").value;

    // VALIDACIÓN
    if (id === "" || nombre === "" || apellido === "" || genero === "") {
      alert("Todos los campos son obligatorios");
      return;
    }

    // CREAR CARD
    const lista = document.getElementById("lista-usuarios");

    const card = document.createElement("div");
    card.classList.add("card");

    card.innerHTML = `
            <strong>Registro exitoso</strong><br>
            ${nombre} ${apellido} (ID: ${id})<br>
            Género: ${genero}
        `;

    lista.appendChild(card);

    // limpiar formulario
    form.reset();
  });
});
