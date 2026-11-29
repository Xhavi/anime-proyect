# Nébula Anime

Plataforma original de descubrimiento de anime, con interfaz Angular y API ASP.NET Core. Se mantiene también la demostración estática en `index.html` mientras se completa la migración.

## Estructura

- `frontend/` — Angular 22, búsqueda, catálogo, favoritos y páginas de episodios.
- `backend/Nebula.Api/` — ASP.NET Core 10, EF Core y SQLite.
- `docs/ARCHITECTURE.md` — instrucciones de desarrollo, endpoints y seguridad.
- `index.html` — demo anterior de GitHub Pages (no es el frontend Angular).

## Empezar

```bash
cd backend/Nebula.Api && dotnet run
# Otra terminal:
cd frontend && npm ci && npm start
```

Abre http://localhost:4200. La API escucha en http://localhost:5050.

Con los dos servidores en ejecución y la configuración de desarrollo predeterminada, ejecuta `npm test` desde `frontend/` para comprobar el catálogo, las fuentes autorizadas, la integración con el origen de Angular y la apertura de rutas directas.

El catálogo de desarrollo incluye títulos ficticios y los episodios 3 y 4 de Morevna bajo CC BY-SA 4.0. Abre http://localhost:4200/anime/morevna para probar el reproductor. La publicidad está desactivada. Las fuentes y sus créditos se documentan en [VIDEO-SOURCES.md](docs/VIDEO-SOURCES.md).
