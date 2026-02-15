function iniciarApp() {
  obtenerCategorias();

  function obtenerCategorias() {
    const url = "https://www.themealdb.com/api/json/v1/1/categories.php";
    fetch(url);
  }
}

document.addEventListener("DOMContentLoaded", iniciarApp);
