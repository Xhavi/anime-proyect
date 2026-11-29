import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { catchError, distinctUntilChanged, map, of, startWith, switchMap } from 'rxjs';
import { CatalogService } from './catalog.service';
import { VideoSource } from './models';

interface SourceLoad {
  status: 'loading' | 'ready' | 'error';
  sources: VideoSource[];
  error?: string;
}

const loading: SourceLoad = { status: 'loading', sources: [] };

@Component({
  selector: 'app-watch',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="shell content watch-page">
      <a class="watch-back" [routerLink]="['/anime', slug()]">← Volver a la serie</a>
      <h1>Episodio {{ number() }}@if (episode(); as current) { · {{ current.title }} }</h1>

      @if (sourceLoad().sources.length) {
        <div class="source-picker" role="group" aria-label="Fuentes de reproducción">
          @for (source of sourceLoad().sources; track source.id) {
            <button type="button" class="source-choice" [attr.aria-pressed]="selected()?.id === source.id"
              (click)="selectSource(source.id)">
              <strong>{{ source.provider }}</strong>
              <span>{{ source.credit?.language ? source.credit?.language + ' · ' : '' }}{{ source.quality }}</span>
            </button>
          }
        </div>
      }

      @if (sourceLoad().status === 'loading') {
        <div class="player-placeholder" role="status">Buscando fuentes autorizadas…</div>
      } @else if (sourceLoad().status === 'error') {
        <div class="player-placeholder" role="alert">{{ sourceLoad().error }}</div>
      } @else if (selected(); as active) {
        @if (failedSourceId() === active.id) {
          <div class="player-placeholder" role="alert">
            <h2>Esta fuente no se pudo reproducir</h2>
            <p>Vuelve a seleccionarla para reintentar o elige otra fuente.</p>
          </div>
        } @else if (safeEmbed(); as embed) {
          <iframe class="video" [src]="embed" [title]="'Reproductor de ' + active.provider"
            allow="fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"
            sandbox="allow-scripts allow-same-origin allow-presentation"></iframe>
        } @else {
          <video class="video" controls playsinline preload="metadata" [src]="active.url"
            [attr.aria-label]="'Episodio ' + number() + ' en ' + active.provider"
            (error)="failedSourceId.set(active.id)">Tu navegador no admite video HTML5.</video>
        }

        @if (active.credit; as credit) {
          <p class="source-credit">
            {{ credit.attribution }} · <a [href]="credit.licenseUrl" target="_blank" rel="noopener noreferrer">{{ credit.license }}</a>
            · <a [href]="credit.workUrl" target="_blank" rel="noopener noreferrer">Publicación original y créditos</a>
          </p>
        }
      } @else {
        <div class="player-placeholder">
          <h2>Video no disponible</h2>
          <p>No hay fuentes autorizadas disponibles para este episodio.</p>
        </div>
      }

      @if (previousEpisode() || nextEpisode()) {
        <nav class="episode-navigation" aria-label="Navegar por episodios">
          @if (previousEpisode(); as previous) {
            <a [routerLink]="['/ver', slug(), previous.number]">← Episodio {{ previous.number }}</a>
          }
          @if (nextEpisode(); as next) {
            <a class="episode-next" [routerLink]="['/ver', slug(), next.number]">Episodio {{ next.number }} →</a>
          }
        </nav>
      }
      <div class="ad-slot">ESPACIO PUBLICITARIO · Desactivado</div>
    </section>
  `,
})
export class WatchComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly api = inject(CatalogService);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly params = toSignal(this.route.paramMap, { initialValue: this.route.snapshot.paramMap });
  private readonly selectedId = signal<number | null>(null);
  readonly failedSourceId = signal<number | null>(null);

  readonly slug = computed(() => this.params().get('slug') ?? '');
  readonly number = computed(() => Number(this.params().get('number')));
  readonly sourceLoad = toSignal(this.route.paramMap.pipe(
    switchMap(params => {
      this.selectedId.set(null);
      this.failedSourceId.set(null);
      return this.api.sources(params.get('slug') ?? '', Number(params.get('number'))).pipe(
        map((sources): SourceLoad => ({ status: 'ready', sources })),
        catchError((error: HttpErrorResponse) => of<SourceLoad>({
          status: 'error',
          sources: [],
          error: error.status === 404 ? 'No se encontró ese episodio.' : 'No se pudo cargar el episodio. Intenta recargar la página.',
        })),
        startWith(loading),
      );
    }),
  ), { initialValue: loading });

  private readonly episodes = toSignal(this.route.paramMap.pipe(
    map(params => params.get('slug') ?? ''),
    distinctUntilChanged(),
    switchMap(slug => this.api.episodes(slug).pipe(startWith([]), catchError(() => of([])))),
  ), { initialValue: [] });

  readonly episode = computed(() => this.episodes().find(episode => episode.number === this.number()));
  readonly previousEpisode = computed(() => this.episodes().filter(episode => episode.number < this.number()).at(-1));
  readonly nextEpisode = computed(() => this.episodes().find(episode => episode.number > this.number()));
  readonly selected = computed(() => {
    const { sources } = this.sourceLoad();
    return sources.find(source => source.id === this.selectedId()) ?? sources[0];
  });
  readonly safeEmbed = computed(() => {
    const source = this.selected();
    // The API filters the current host allowlist before returning sources.
    return source?.kind === 'embed' ? this.sanitizer.bypassSecurityTrustResourceUrl(source.url) : null;
  });

  selectSource(id: number) {
    this.failedSourceId.set(null);
    this.selectedId.set(id);
  }
}
