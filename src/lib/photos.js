/* Fotos de alumnos y sprites.
   Las imágenes viven en src/assets/fotos/ y Vite las empaqueta automáticamente.
   Para agregar una foto nueva: copia "nombre.jpg" (o .png/.webp) a esa carpeta
   y usa el mismo nombre (sin importar mayúsculas) en el campo `photos` de src/data/db.js. */

const modules = import.meta.glob('../assets/fotos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
});

// clave normalizada (minúsculas, sin extensión ni espacios) -> URL
const photoMap = {};
Object.entries(modules).forEach(([path, url]) => {
  const file = path.split('/').pop();
  photoMap[normalize(file)] = url;
});

function normalize(name) {
  return String(name)
    .trim()
    .replace(/\.(jpe?g|png|webp)$/i, '')
    .replace(/[\s_-]+/g, '')
    .toLowerCase();
}

/** Devuelve la primera URL de foto que exista para la lista de nombres, o null. */
export function resolvePhoto(names) {
  for (const n of names || []) {
    const url = photoMap[normalize(n)];
    if (url) return url;
  }
  return null;
}

/* ---------- Sprites con fondo blanco eliminado (canvas) ---------- */
const cleanSpriteCache = new Map();

function removeWhiteBackgroundFromImage(img) {
  const w = img.naturalWidth || img.width;
  const h = img.naturalHeight || img.height;
  const off = document.createElement('canvas');
  off.width = w;
  off.height = h;
  const octx = off.getContext('2d');
  octx.drawImage(img, 0, 0);

  const imgData = octx.getImageData(0, 0, w, h);
  const data = imgData.data;

  const isNearWhite = (pxIdx) => {
    const r = data[pxIdx];
    const g = data[pxIdx + 1];
    const b = data[pxIdx + 2];
    const maxC = Math.max(r, g, b);
    const minC = Math.min(r, g, b);
    return minC >= 205 && (maxC - minC) <= 36;
  };

  const visited = new Uint8Array(w * h);
  const queue = [];

  const pushIfWhite = (x, y) => {
    if (x < 0 || x >= w || y < 0 || y >= h) return;
    const pos = y * w + x;
    if (visited[pos]) return;
    visited[pos] = 1;
    if (isNearWhite(pos * 4)) {
      queue.push(pos);
    }
  };

  for (let x = 0; x < w; x++) {
    pushIfWhite(x, 0);
    pushIfWhite(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    pushIfWhite(0, y);
    pushIfWhite(w - 1, y);
  }

  let head = 0;
  while (head < queue.length) {
    const pos = queue[head++];
    const px = pos * 4;
    data[px + 3] = 0;

    const x = pos % w;
    const y = (pos - x) / w;
    pushIfWhite(x + 1, y);
    pushIfWhite(x - 1, y);
    pushIfWhite(x, y + 1);
    pushIfWhite(x, y - 1);
  }

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    if (r >= 238 && g >= 238 && b >= 238 && Math.max(r, g, b) - Math.min(r, g, b) <= 16) {
      data[i + 3] = 0;
    }
  }

  octx.putImageData(imgData, 0, 0);
  return off;
}

/** Carga una imagen y le quita el fondo blanco. Devuelve una Promise (canvas | img | null). */
export function loadTransparentSprite(names) {
  const key = JSON.stringify(names || []);
  if (cleanSpriteCache.has(key)) return Promise.resolve(cleanSpriteCache.get(key));

  const url = resolvePhoto(names);
  if (!url) {
    cleanSpriteCache.set(key, null);
    return Promise.resolve(null);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let result;
      try {
        result = removeWhiteBackgroundFromImage(img);
      } catch (_) {
        result = img;
      }
      cleanSpriteCache.set(key, result);
      resolve(result);
    };
    img.onerror = () => {
      cleanSpriteCache.set(key, null);
      resolve(null);
    };
    img.src = url;
  });
}

/* ---------- Poses de Joseph para el nivel bonus ---------- */
export const josephSprites = { quieto: null, iz: null, de: null, sa: null };

/* Ajuste fino opcional por pose si algún sprite se ve más ancho o angosto */
export const spriteScaleAdjust = { quieto: 1.0, iz: 0.92, de: 0.92, sa: 0.98 };

export function preloadJosephSprites() {
  const poses = {
    quieto: ['josephquieto'],
    iz: ['josephiz'],
    de: ['josephde'],
    sa: ['josephsa'],
  };
  Object.entries(poses).forEach(([pose, names]) => {
    loadTransparentSprite(names).then((spr) => {
      josephSprites[pose] = spr;
    });
  });
}
