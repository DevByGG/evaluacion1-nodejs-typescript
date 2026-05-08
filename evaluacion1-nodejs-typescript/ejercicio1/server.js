/**
 * server.js
 * Servidor HTTP creado con Node.js puro (sin frameworks externos).
 * Escucha peticiones en el puerto 3000.
 * 
 * Lógica principal:
 * - Cuando el usuario accede a "/", se sirve la vista 1 (formulario).
 * - Cuando el formulario se envía por POST a "/animal", el servidor
 *   intercepta el nombre del animal y redirige a la vista 2,
 *   pasando el nombre como parámetro en la URL.
 * - Cuando el usuario accede a "/resultado", se sirve la vista 2
 *   mostrando el nombre del animal recibido.
 */

const http = require('http');      // Módulo nativo para crear el servidor HTTP
const fs   = require('fs');        // Módulo nativo para leer archivos del disco
const path = require('path');      // Módulo nativo para manejar rutas de archivos
const url  = require('url');       // Módulo nativo para parsear URLs y query strings

// Puerto donde el servidor estará escuchando
const PORT = 3000;

/**
 * Lee un archivo HTML del directorio "views" y lo envía al cliente.
 * @param {http.ServerResponse} res - Objeto de respuesta HTTP
 * @param {string} filename - Nombre del archivo HTML a servir
 */
function servirVista(res, filename) {
  const filePath = path.join(__dirname, 'views', filename);
  fs.readFile(filePath, 'utf8', (err, data) => {
    if (err) {
      // Si el archivo no existe, devolvemos un error 500
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Error interno: no se pudo leer la vista.');
      return;
    }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
}

/**
 * Crea el servidor HTTP.
 * Node intercepta cada petición entrante y la procesa según la ruta.
 */
const servidor = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // Parseamos la URL con sus query params
  const ruta      = parsedUrl.pathname;       // Obtenemos solo la ruta (sin query)

  // ── RUTA 1: Página de inicio con el formulario ──────────────────────────────
  if (ruta === '/' && req.method === 'GET') {
    servirVista(res, 'index.html');

  // ── RUTA 2: Recibir el formulario por POST ───────────────────────────────────
  } else if (ruta === '/animal' && req.method === 'POST') {
    let cuerpo = '';

    // Node recibe el cuerpo del POST en fragmentos (chunks); los acumulamos
    req.on('data', chunk => { cuerpo += chunk.toString(); });

    // Cuando termina de llegar el cuerpo, procesamos el dato
    req.on('end', () => {
      // Parseamos el cuerpo URL-encoded: "animal=perro" → { animal: 'perro' }
      const params = new URLSearchParams(cuerpo);
      const nombreAnimal = params.get('animal') || 'desconocido';

      // Interceptamos el nombre y redirigimos a la vista de resultado
      // La redirección 302 hace que el navegador cargue la nueva página
      res.writeHead(302, {
        'Location': `/resultado?animal=${encodeURIComponent(nombreAnimal)}`
      });
      res.end();
    });

  // ── RUTA 3: Mostrar el resultado con el nombre del animal ────────────────────
  } else if (ruta === '/resultado' && req.method === 'GET') {
    // Leemos el nombre del animal desde el query string de la URL
    const nombreAnimal = parsedUrl.query.animal || 'desconocido';

    // Leemos la vista 2 y reemplazamos el marcador con el nombre real
    const filePath = path.join(__dirname, 'views', 'resultado.html');
    fs.readFile(filePath, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Error interno.');
        return;
      }
      // Sustituimos el marcador {{ANIMAL}} por el nombre recibido
      const htmlFinal = data.replace('{{ANIMAL}}', nombreAnimal);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(htmlFinal);
    });

  // ── RUTA no encontrada ───────────────────────────────────────────────────────
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Página no encontrada.');
  }
});

// Iniciamos el servidor y mostramos un mensaje en consola
servidor.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
