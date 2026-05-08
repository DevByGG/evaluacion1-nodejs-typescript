# Evaluación N.º 1 — Node.js y TypeScript

> **Unidad Curricular:** Programación del Lado Servidor  
> **Ponderación:** 25 % (5 puntos)  
> **Estudiante:** [Tu Nombre Completo]

---

## 📁 Estructura del Repositorio

```
evaluacion1-nodejs-typescript/
├── ejercicio1/
│   ├── server.js           ← Servidor HTTP con Node.js puro
│   └── views/
│       ├── index.html      ← Vista 1: formulario del animal
│       └── resultado.html  ← Vista 2: muestra el nombre recibido
├── ejercicio2/
│   ├── peliculas.ts        ← Enumeraciones en TypeScript
│   └── tsconfig.json       ← Configuración del compilador TypeScript
└── README.md
```

---

## ✅ Requisitos Previos

Antes de ejecutar cualquier ejercicio, asegúrate de tener instalado:

| Herramienta | Versión mínima | Verificar con |
|-------------|---------------|---------------|
| Node.js     | 18 o superior | `node -v`     |
| npm         | 8 o superior  | `npm -v`      |

> TypeScript se instala como dependencia local en el ejercicio 2, no es necesario instalarlo globalmente.

---

## 🚀 Ejercicio 1 — Servidor Node.js con Dos Vistas

### ¿Qué hace?
Solicita al usuario el nombre de su animal favorito mediante un formulario HTML. Node.js intercepta la petición POST, extrae el nombre y redirige a una segunda página que muestra el dato recibido.

### Pasos para ejecutarlo

```bash
# 1. Entrar a la carpeta del ejercicio
cd ejercicio1

# 2. Iniciar el servidor (no requiere npm install, usa módulos nativos)
node server.js
```

```
✔ Servidor corriendo en http://localhost:3000
```

```bash
# 3. Abrir el navegador en:
http://localhost:3000
```

### Flujo de uso
1. Se abre la **Vista 1** con un formulario.
2. El usuario escribe el nombre de su animal favorito y presiona el botón.
3. Node.js intercepta el POST, extrae el nombre y redirige automáticamente.
4. Se carga la **Vista 2** mostrando el nombre del animal recibido.
5. El botón "← Volver al inicio" regresa a la Vista 1.

### Para detener el servidor
Presionar `Ctrl + C` en la terminal.

---

## 🚀 Ejercicio 2 — Enumeraciones en TypeScript

### ¿Qué hace?
Define dos enumeraciones (`GeneroPelicula` y `PaisPelicula`), una interfaz `Pelicula` y un arreglo de películas. Muestra en consola los valores de los enums y la lista completa de películas con su género, país y año.

### Pasos para ejecutarlo

```bash
# 1. Entrar a la carpeta del ejercicio
cd ejercicio2

# 2. Instalar las dependencias (TypeScript + tipos de Node)
npm install

# 3. Compilar el archivo TypeScript a JavaScript
npx tsc

# 4. Ejecutar el programa compilado
node dist/peliculas.js
```

### Salida esperada en consola
```
═══════════════════════════════════════════════════════
        EJERCICIO 2 – Enumeraciones en TypeScript       
═══════════════════════════════════════════════════════

📽️  Géneros disponibles en el enum GeneroPelicula:
   1. Acción
   2. Comedia
   3. Drama
   ...

🌍  Países disponibles en el enum PaisPelicula:
   1. Estados Unidos
   2. México
   ...

🎬  Lista de películas:
──────────────────────────────────────────────────────
  [1] El Señor de los Anillos
      Género : Fantasía
      País   : Estados Unidos
      Año    : 2001
  ...
```

---

## 📄 Documento Académico

El trabajo incluye un documento Word con formato APA que explica en detalle ambos ejercicios, el marco teórico, el código desarrollado y lo aprendido durante la actividad.

---

## 🔗 Tecnologías Utilizadas

- **Node.js** — entorno de ejecución JavaScript del lado servidor
- **TypeScript** — superset de JavaScript con tipado estático
- **HTML / CSS** — vistas del lado cliente (Ejercicio 1)
- **Módulos nativos de Node:** `http`, `fs`, `path`, `url`
