const btn = document.getElementById("btn");
const salida = document.getElementById("resultado");


function renderGatos(datos) {
  const html = datos.map(u => `
    <div class="col-md-4 col-sm-6 mb-3">
      <div class="card p-3 bg-white">
        <div class="card-body">
          <p class="card-text">${u.fact}</p>
        </div>
      </div>
    </div>
  `).join("");
  salida.innerHTML = html;
}


btn.addEventListener("click", () => {
  salida.classList.add("loading");
  salida.innerHTML = "<p class='text-warning fw-bold'>Cargando datos...</p>";

  fetch("https://catfact.ninja/facts")
    .then(respuesta => {
      if (!respuesta.ok) {
        throw new Error(`HTTP ${respuesta.status} ${respuesta.statusText}`);
      }
      return respuesta.json();
    })
    .then(datos => {
      renderGatos(datos.data);
    })
    .catch(err => {
      console.error("Error en fetch GET:", err);
      salida.innerHTML = '<p class="error">Ocurrió un error al cargar los datos.</p>';
    })
    .finally(() => {
      salida.classList.remove("loading");
    });
});
