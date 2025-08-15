const API_KEY = "d5410a5b3f530d87786cb01ca5aef272";

async function buscarClima() {
  const ciudad = document.getElementById('ciudad').value.trim();
  const resultado = document.getElementById('resultado');

  if (ciudad === "") {
    resultado.innerHTML = "<p>Por favor ingresa una ciudad.</p>";
    return;
  }

  resultado.innerHTML = "<p>Buscando clima...</p>";

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&units=metric&lang=es&appid=${API_KEY}`);
    const datos = await res.json();

    if (datos.cod === "404") {
      resultado.innerHTML = `<p>Ciudad no encontrada.</p>`;
    } else {
      const nombre = datos.name;
      const temperatura = datos.main.temp;
      const descripcion = datos.weather[0].description;
      const icono = datos.weather[0].icon;

      resultado.innerHTML = `
        <h2>${nombre}</h2>
        <img src="https://openweathermap.org/img/wn/${icono}@2x.png" alt="${descripcion}">
        <p><strong>Temperatura:</strong> ${temperatura} °C</p>
        <p><strong>Clima:</strong> ${descripcion}</p>
      `;
    }
  } catch (error) {
    resultado.innerHTML = "<p>Error al obtener el clima.</p>";
    console.error(error);
  }
}
