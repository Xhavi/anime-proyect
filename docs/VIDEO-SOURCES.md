# Fuentes de reproducción autorizadas

El reproductor muestra las opciones de cada episodio por proveedor, idioma y calidad. Los enlaces de navegación llevan al episodio publicado anterior o siguiente.

## Morevna en desarrollo

Abre http://localhost:4200/anime/morevna con la API y Angular en ejecución. Los créditos de cada fuente enlazan a la publicación del estudio y a la licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

- **Episodio 3** con video en inglés de Wikimedia Commons y del canal de Morevna Project en YouTube. [Publicación y créditos](https://morevnaproject.org/anime/episode-3/) · [Ficha del video en Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Morevna_Episode_3.0.2_(English).webm)
- **Episodio 4** con video en ruso publicado por Morevna Project en Internet Archive y versión en inglés de su canal de YouTube. [Publicación y créditos](https://morevnaproject.org/anime/episode-4/) · [Video de Internet Archive](https://archive.org/details/morevna-ep4)

Los videos proceden de los proveedores señalados, con sus versiones y créditos originales. La configuración de desarrollo carga la serie una vez y autoriza los hosts de esta muestra. Para desactivar la carga y la lista de hosts de la muestra, configura `VideoDemo__Enabled=false` en el entorno de la API. La opción aplica al arrancar.

## Registrar un video propio o licenciado

- Configura `NEBULA_VIDEO_HOSTS` en la API con los hosts separados por comas. Si se define, sustituye la lista de desarrollo. En producción, define los hosts explícitamente.
- Confirma que el titular y el proveedor permiten la modalidad de reproducción elegida. Si habrá publicidad, verifica también las condiciones de uso comercial. Registra la fuente con `distributionAuthorized: true` y los créditos o el registro de licencia que corresponda.
- Elige `embed` para una URL HTTPS de reproducción incrustada o `direct` para un archivo compatible con video HTML5. La API comprueba el host exacto al guardar y al devolver la fuente pública. El navegador sigue las redirecciones del proveedor para la reproducción.
- Envía el encabezado `X-Admin-Key` solo desde clientes administrativos de confianza.

Envía un POST a `/api/admin/episodes/{id}/sources` con los datos de la fuente. El bloque `credit` es opcional para mantener compatibilidad con fuentes existentes y permite mostrar idioma y atribución junto al reproductor.

```json
{
  "provider": "Mi CDN",
  "kind": "direct",
  "url": "https://video.ejemplo.com/episodio.mp4",
  "quality": "1080p",
  "distributionAuthorized": true,
  "credit": {
    "language": "Español",
    "attribution": "Nombre del estudio o titular",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
    "workUrl": "https://estudio.ejemplo.com/episodio"
  }
}
```

Consulta `GET /api/anime/{slug}/episodes/{number}/sources` para verificar las fuentes publicadas. Para retirar una fuente, usa `DELETE /api/admin/sources/{id}`. Para quitar un proveedor completo, actualiza `NEBULA_VIDEO_HOSTS` y reinicia la API.
