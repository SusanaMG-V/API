async function cargarGaleria() {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/photos');
    if (!respuesta.ok) throw new Error("No se pudo obtener la galería");

    const fotos = await respuesta.json();
    const galeria = document.getElementById('galeria');

    // Mostrar las primeras 20 imágenes con sus títulos
    const primerasFotos = fotos.slice(0, 20);

    primerasFotos.forEach(foto => {
      const div = document.createElement('div');
      div.classList.add('foto');

      div.innerHTML = `
        <img src="${foto.url}" alt="${foto.title}">
        <p>${foto.title}</p>
      `;
      galeria.appendChild(div);
    });
  } catch (error) {
    console.error("Error al cargar las fotos:", error);
    document.getElementById('galeria').innerHTML = "<p>Error al cargar la galería.</p>";
  }
}

cargarGaleria();
