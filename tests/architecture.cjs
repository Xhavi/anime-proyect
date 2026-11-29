const assert = require('node:assert/strict');

const apiUrl = 'http://localhost:5050';
const webOrigin = 'http://localhost:4200';

async function get(path) {
  const response = await fetch(`${apiUrl}${path}`, {
    headers: { Origin: webOrigin },
    signal: AbortSignal.timeout(5000),
  });
  assert.equal(response.status, 200, `GET ${path}`);
  assert.equal(response.headers.get('access-control-allow-origin'), webOrigin, path);
  return response.json();
}

async function main() {
  assert.equal((await get('/api/health')).status, 'ok');

  const catalog = await get('/api/anime');
  assert.ok(Array.isArray(catalog.items));
  assert.ok(catalog.total >= catalog.items.length);

  const anime = catalog.items.find((entry) => entry.episodeCount > 0);
  assert.ok(anime, 'El catálogo de desarrollo debe incluir una serie con episodios publicados');
  const animePath = `/api/anime/${encodeURIComponent(anime.slug)}`;
  assert.equal((await get(animePath)).id, anime.id);

  const episodes = await get(`${animePath}/episodes`);
  assert.ok(episodes.length > 0 && episodes.every((episode) => episode.isPublished));
  const sources = await get(`${animePath}/episodes/${episodes[0].number}/sources`);
  assert.ok(Array.isArray(sources));

  const episodePath = `/ver/${encodeURIComponent(anime.slug)}/${episodes[0].number}`;
  const page = await fetch(`${webOrigin}${episodePath}`, { signal: AbortSignal.timeout(5000) });
  assert.equal(page.status, 200, `GET ${episodePath}`);
  assert.match(await page.text(), /<base href="\/">/, 'Las rutas directas necesitan resolver los archivos desde la raíz');

  const admin = await fetch(`${apiUrl}/api/admin/anime`, { signal: AbortSignal.timeout(5000) });
  assert.equal(admin.status, 401);
  console.log('OK: salud, CORS, catálogo, episodios, fuentes, ruta directa y acceso administrativo');
}

main().catch((error) => {
  console.error(`Error al comprobar Nébula Anime en ${webOrigin} y su API en ${apiUrl}.`, error);
  process.exitCode = 1;
});
