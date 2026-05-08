/**
 * peliculas.ts
 * Ejercicio 2 – Enumeraciones en TypeScript
 *
 * Se definen dos enumeraciones (enum):
 *   1. GeneroPelicula  → géneros cinematográficos
 *   2. PaisPelicula    → países de origen de una película
 *
 * Luego se crea un arreglo de películas tipado y se muestran en consola.
 */

// ── 1. Enumeración de géneros de películas ───────────────────────────────────
/**
 * Enum que representa los géneros cinematográficos disponibles.
 * TypeScript asigna automáticamente valores numéricos comenzando en 0,
 * pero aquí usamos strings para que los mensajes sean legibles.
 */
enum GeneroPelicula {
  Accion     = "Acción",
  Comedia    = "Comedia",
  Drama      = "Drama",
  Terror     = "Terror",
  CienciaFiccion = "Ciencia Ficción",
  Animacion  = "Animación",
  Documental = "Documental",
  Romance    = "Romance",
  Thriller   = "Thriller",
  Fantasia   = "Fantasía",
}

// ── 2. Enumeración de países de origen ──────────────────────────────────────
/**
 * Enum que representa los países donde fue producida la película.
 */
enum PaisPelicula {
  EstadosUnidos = "Estados Unidos",
  Mexico        = "México",
  Argentina     = "Argentina",
  Espana        = "España",
  Francia       = "Francia",
  Japon         = "Japón",
  CoreaDelSur   = "Corea del Sur",
  ReinoUnido    = "Reino Unido",
  Italia        = "Italia",
  Brasil        = "Brasil",
}

// ── 3. Interfaz que define la estructura de una película ────────────────────
/**
 * Cada película debe tener un título (string),
 * un género (del enum GeneroPelicula) y
 * un país (del enum PaisPelicula).
 */
interface Pelicula {
  titulo: string;
  genero: GeneroPelicula;
  pais:   PaisPelicula;
  anio:   number;
}

// ── 4. Lista de películas de ejemplo ────────────────────────────────────────
// Creamos un arreglo tipado usando la interfaz Pelicula
const peliculas: Pelicula[] = [
  { titulo: "El Señor de los Anillos", genero: GeneroPelicula.Fantasia,       pais: PaisPelicula.EstadosUnidos, anio: 2001 },
  { titulo: "Parásitos",               genero: GeneroPelicula.Thriller,       pais: PaisPelicula.CoreaDelSur,   anio: 2019 },
  { titulo: "El Laberinto del Fauno",  genero: GeneroPelicula.Fantasia,       pais: PaisPelicula.Espana,        anio: 2006 },
  { titulo: "Interstellar",            genero: GeneroPelicula.CienciaFiccion, pais: PaisPelicula.EstadosUnidos, anio: 2014 },
  { titulo: "Amarcord",               genero: GeneroPelicula.Drama,          pais: PaisPelicula.Italia,        anio: 1973 },
  { titulo: "La La Land",             genero: GeneroPelicula.Romance,        pais: PaisPelicula.EstadosUnidos, anio: 2016 },
  { titulo: "Mi Vecino Totoro",       genero: GeneroPelicula.Animacion,      pais: PaisPelicula.Japon,         anio: 1988 },
  { titulo: "City of God",            genero: GeneroPelicula.Drama,          pais: PaisPelicula.Brasil,        anio: 2002 },
];

// ── 5. Función para mostrar una película en consola ─────────────────────────
/**
 * Imprime los datos de una película con formato de tabla.
 * @param pelicula - Objeto de tipo Pelicula
 * @param indice   - Número de posición en la lista
 */
function mostrarPelicula(pelicula: Pelicula, indice: number): void {
  console.log(`\n  [${indice + 1}] ${pelicula.titulo}`);
  console.log(`      Género : ${pelicula.genero}`);
  console.log(`      País   : ${pelicula.pais}`);
  console.log(`      Año    : ${pelicula.anio}`);
}

// ── 6. Función que muestra todos los géneros del enum ──────────────────────
/**
 * Itera sobre los valores del enum GeneroPelicula y los lista.
 * Usamos Object.values() porque el enum usa string values.
 */
function mostrarGenerosDisponibles(): void {
  console.log("\n📽️  Géneros disponibles en el enum GeneroPelicula:");
  Object.values(GeneroPelicula).forEach((genero, i) => {
    console.log(`   ${i + 1}. ${genero}`);
  });
}

// ── 7. Función que muestra todos los países del enum ────────────────────────
function mostrarPaisesDisponibles(): void {
  console.log("\n🌍  Países disponibles en el enum PaisPelicula:");
  Object.values(PaisPelicula).forEach((pais, i) => {
    console.log(`   ${i + 1}. ${pais}`);
  });
}

// ── 8. Ejecución principal ───────────────────────────────────────────────────
console.log("═══════════════════════════════════════════════════════");
console.log("        EJERCICIO 2 – Enumeraciones en TypeScript       ");
console.log("═══════════════════════════════════════════════════════");

// Mostramos los valores de ambos enums
mostrarGenerosDisponibles();
mostrarPaisesDisponibles();

// Mostramos la lista de películas
console.log("\n🎬  Lista de películas:");
console.log("──────────────────────────────────────────────────────");
peliculas.forEach((pelicula, indice) => mostrarPelicula(pelicula, indice));

console.log("\n══════════════════════════════════════════════════════\n");

// Exportamos para que el módulo sea compatible con ts-node
export { GeneroPelicula, PaisPelicula, Pelicula };
