# Actividad 2.6 - Backend con Node.js, Express y Cheerio

## Objetivo

Construir una API REST en Node.js + Express que lea el archivo `catalogo.html` desde el servidor, procese su contenido con Cheerio y devuelva la información del catálogo de libros en formato JSON.

La solución utiliza separación por capas:

- `routes`: define las rutas o endpoints.
- `controllers`: recibe las solicitudes HTTP y responde al cliente.
- `services`: contiene la lógica para leer y procesar el HTML.
- `utils`: contiene funciones auxiliares para limpiar textos.
- `public`: contiene el archivo `catalogo.html` entregado por la evaluación.

## Instalación

1. Abrir la carpeta del proyecto en VS Code.
2. Abrir una terminal dentro de VS Code.
3. Ejecutar:

```bash
npm install
```

## Ejecución

Para iniciar el servidor:

```bash
npm start
```

También se puede ejecutar en modo desarrollo:

```bash
npm run dev
```

El servidor queda disponible en:

```text
http://localhost:3000
```

## Endpoints disponibles

### 1. Obtener todos los libros

**GET** `/api/libros`

URL para Postman:

```text
http://localhost:3000/api/libros
```

Respuesta esperada:

```json
{
  "exito": true,
  "total": 8,
  "datos": [
    {
      "id": 1,
      "categoria": "programacion",
      "titulo": "Introducción a los Algoritmos",
      "autor": "Thomas H. Cormen",
      "isbn": "978-0-262-03384-8",
      "anio": 2022,
      "editorial": "MIT Press",
      "estado": "disponible",
      "ubicacion": "Estante A-12"
    }
  ]
}
```

### 2. Obtener solo libros disponibles

**GET** `/api/libros/disponibles`

URL para Postman:

```text
http://localhost:3000/api/libros/disponibles
```

Este endpoint filtra los libros cuyo estado es `disponible`.

### 3. Obtener libros por categoría

**GET** `/api/libros/categoria/:categoria`

Ejemplo para Postman:

```text
http://localhost:3000/api/libros/categoria/redes
```

Respuesta esperada:

```json
{
  "exito": true,
  "categoria": "redes",
  "total": 2,
  "datos": []
}
```

Categorías disponibles:

- `programacion`
- `base-de-datos`
- `redes`
- `sistemas-operativos`

### 4. Obtener categorías disponibles

**GET** `/api/categorias`

URL para Postman:

```text
http://localhost:3000/api/categorias
```

## Manejo de errores

### Ruta inexistente

Si se ingresa una URL que no existe, la API responde con código 404:

```json
{
  "exito": false,
  "mensaje": "Ruta no encontrada. Revisa la URL solicitada."
}
```

### Categoría inexistente

Ejemplo:

```text
http://localhost:3000/api/libros/categoria/musica
```

Respuesta:

```json
{
  "exito": false,
  "mensaje": "No se encontraron libros para la categoría: \"musica\"."
}
```

## Selectores utilizados con Cheerio

En el archivo `src/services/catalogo.service.js` se usa Cheerio para consultar el DOM del archivo HTML.

Selectores principales:

- `.libro`: selecciona cada tarjeta o bloque de libro.
- `.titulo`: extrae el título del libro.
- `.autor`: extrae el autor.
- `.isbn`: extrae el ISBN y luego se elimina el texto `ISBN:`.
- `.anio`: extrae el año y luego se elimina el texto `Año:`.
- `.editorial`: extrae la editorial y luego se elimina el texto `Editorial:`.
- `.estado`: extrae si el libro está disponible o prestado.
- `.ubicacion`: extrae la ubicación física del libro.
- `data-id`: atributo HTML usado para obtener el identificador del libro.
- `data-categoria`: atributo HTML usado para obtener la categoría.

## Guía para capturas de evidencia

Para la entrega se recomienda tomar estas capturas:

1. Estructura del proyecto en VS Code, mostrando carpetas `src`, `public`, `controllers`, `routes`, `services` y `utils`.
2. Terminal con el comando `npm start` y el mensaje: `Servidor ejecutándose en http://localhost:3000`.
3. Postman con `GET http://localhost:3000/api/libros`.
4. Postman con `GET http://localhost:3000/api/libros/disponibles`.
5. Postman con `GET http://localhost:3000/api/libros/categoria/redes`.
6. Postman con `GET http://localhost:3000/api/libros/categoria/musica` para evidenciar error 404 controlado.

## Preguntas de cierre

### 1. ¿Qué ventaja ofrece Cheerio para procesar HTML en backend y en qué casos lo usarías?

Cheerio permite cargar un documento HTML en el servidor y recorrerlo usando selectores similares a CSS o jQuery. Es útil cuando se necesita extraer datos desde una página HTML antigua, una maqueta estática o un sistema legacy que no posee API.

### 2. ¿Qué selector CSS resultó más útil y por qué?

El selector más útil fue `.libro`, porque permite recorrer cada bloque del catálogo y extraer desde ahí todos los datos relacionados con un libro específico. Luego, dentro de cada bloque, se usan selectores como `.titulo`, `.autor`, `.isbn`, `.estado` y `.ubicacion`.

### 3. ¿Qué error o caso borde se manejó y cómo se resolvió?

Se manejó el caso de una categoría inexistente. Por ejemplo, si se consulta `/api/libros/categoria/musica`, el sistema valida que no existen resultados y responde con código HTTP 404 y un mensaje claro indicando que no se encontraron libros para esa categoría.

## Comandos Git sugeridos

```bash
git init
git add .
git commit -m "Inicializa proyecto backend con Express y Cheerio"
git branch -M main
git remote add origin URL_DE_TU_REPOSITORIO
git push -u origin main
```
