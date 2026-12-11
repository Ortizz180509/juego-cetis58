# Juego CETis 58 · Semana de Sellos

Juego en React (Vite + Tailwind CSS) donde el Profe Cristian Romero revisa cuadernillos,
decide si cree o no la excusa de cada alumno y juega un nivel bonus estilo Mario.

## Requisitos

- Node.js 20.19 o superior
- npm

## Uso

```bash
npm install      # instala dependencias
npm run dev      # servidor de desarrollo (http://localhost:5173)
npm run build    # genera la carpeta dist/ para publicar
npm run preview  # prueba el build localmente
```

## API externa (Public APIs)

Se consume **Excuser** (https://github.com/public-apis/public-apis → categoría *Entertainment*, sin autenticación).
La petición está en `src/App.jsx` (`fetchExcuse`) y el resultado se muestra en el menú principal:

```
GET https://excuser-three.vercel.app/v1/excuse/college
→ [{ "id": 7, "excuse": "...", "category": "college" }]
```

Maneja los estados *cargando*, *éxito* y *error* (si la API falla, el juego sigue funcionando).

## Rutas (react-router-dom)

| Ruta | Página |
|---|---|
| `/` | Juego |
| `/quienes-somos` | Equipo y descripción |
| cualquier otra | Error 404 |

`vercel.json` y `public/_redirects` hacen que las rutas funcionen al publicar en Vercel o Netlify.

## Estructura

```
src/
├── App.jsx                 # estado y flujo del juego
├── index.css               # Tailwind + estilos propios (papel, sellos, animaciones)
├── assets/fotos/           # fotos de alumnos y sprites de Joseph
├── data/
│   ├── db.js               # casos por dificultad (alumnos, excusas, evidencias)
│   ├── characters.js       # el profe y el personaje del nivel bonus
│   └── portraits.js        # retrato SVG de respaldo
├── lib/
│   ├── audio.js            # sonidos sintetizados (Web Audio)
│   ├── photos.js           # carga de fotos y sprites sin fondo blanco
│   ├── gameLogic.js        # cola aleatoria, turnos bonus, rangos
│   └── marioEngine.js      # motor del nivel Mario (canvas)
├── hooks/useTypewriter.js
└── components/             # pantallas y modales
```

## Agregar la foto de un alumno

1. Copia la foto a `src/assets/fotos/` (por ejemplo `camila.jpg`).
2. El nombre debe coincidir (sin importar mayúsculas) con el campo `photos` del alumno en `src/data/db.js`
   (por ejemplo `photos: ["Camila"]`). Si no hay foto se muestra un retrato dibujado.
