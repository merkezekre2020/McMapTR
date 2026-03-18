import { lazy, Suspense, useMemo } from 'react';
import { EmptyState, ErrorState, LoadingState } from './components/StatusState';
import { useRestaurants } from './hooks/useRestaurants';
import type { Restaurant } from './types/restaurant';

const MapPanel = lazy(() =>
  import('./components/MapPanel').then((module) => ({
    default: module.MapPanel,
  }))
);

function countWithHours(restaurants: Restaurant[]) {
  return restaurants.filter(
    (restaurant) => restaurant.capabilities.open24Hours || restaurant.hours.open || restaurant.hours.close
  ).length;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat('tr-TR', {
    dateStyle: 'long',
    timeStyle: 'short',
  }).format(new Date(value));
}

export default function App() {
  const { state, retry } = useRestaurants();

  const summary = useMemo(() => {
    if (state.status !== 'success' && state.status !== 'empty') {
      return null;
    }

    const provinceCount = new Set(state.restaurants.map((restaurant) => restaurant.province)).size;

    return {
      total: state.restaurants.length,
      provinceCount,
      withHours: countWithHours(state.restaurants),
      skippedCount: state.dataset.sourceCount - state.restaurants.length,
      sourceUrl: state.dataset.sourceUrl,
      generatedAt: state.dataset.generatedAt,
    };
  }, [state]);

  return (
    <div className="app-shell">
      <div className="app-shell__backdrop" aria-hidden="true" />
      <main className="app-shell__content">
        <section className="hero">
          <div className="hero__brand">McMapTR</div>
          <div className="hero__copy">
            <p className="section-kicker">Türkiye geneli restoran haritası</p>
            <h1>McDonald&apos;s şubelerini Leaflet üzerinde tek bakışta keşfet.</h1>
            <p>
              Resmi restoran verisi üzerinden çalışan, kümelenmiş işaretçiler ve ayrıntı popupları ile
              hazırlanmış React haritası.
            </p>
          </div>

          {summary ? (
            <div className="hero__stats" aria-label="Özet bilgiler">
              <article className="stat-card">
                <strong>{summary.total}</strong>
                <span>Konum</span>
              </article>
              <article className="stat-card">
                <strong>{summary.provinceCount}</strong>
                <span>İl</span>
              </article>
              <article className="stat-card">
                <strong>{summary.withHours}</strong>
                <span>Çalışma saati bilgisi</span>
              </article>
            </div>
          ) : null}
        </section>

        <section className="workspace">
          {state.status === 'loading' ? <LoadingState /> : null}
          {state.status === 'error' ? <ErrorState message={state.error} onRetry={retry} /> : null}
          {state.status === 'empty' ? <EmptyState /> : null}

          {state.status === 'success' && summary ? (
            <>
              <Suspense fallback={<LoadingState />}>
                <MapPanel restaurants={state.restaurants} />
              </Suspense>
              <aside className="info-rail">
                <article className="info-card">
                  <p className="section-kicker">Veri kaynağı</p>
                  <h2>Güncellenebilir yapı</h2>
                  <p>
                    Veriler yerel JSON dosyasından yükleniyor. Sonradan API&apos;ye geçirmek için tek değişmesi
                    gereken katman servis dosyası.
                  </p>
                  <dl className="info-list">
                    <div>
                      <dt>Son senkron</dt>
                      <dd>{formatDate(summary.generatedAt)}</dd>
                    </div>
                    <div>
                      <dt>Resmi kaynak</dt>
                      <dd>
                        <a href={summary.sourceUrl} target="_blank" rel="noreferrer">
                          McDonald&apos;s Türkiye API
                        </a>
                      </dd>
                    </div>
                    <div>
                      <dt>Atlanan kayıt</dt>
                      <dd>{summary.skippedCount}</dd>
                    </div>
                  </dl>
                </article>

                <article className="info-card">
                  <p className="section-kicker">Kullanım</p>
                  <h2>Harita etkileşimi</h2>
                  <ul className="bullet-list">
                    <li>Kümelerin üstüne tıklayarak yakın şubeleri aç.</li>
                    <li>Tekil işaretçiye tıklayarak adres ve çalışma saatini gör.</li>
                    <li>Mobilde harita ve bilgi paneli dikey akışla düzenlenir.</li>
                  </ul>
                </article>
              </aside>
            </>
          ) : null}
        </section>
      </main>
    </div>
  );
}
