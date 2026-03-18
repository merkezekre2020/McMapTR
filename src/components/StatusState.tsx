export function LoadingState() {
  return (
    <section className="state-card state-card--loading" aria-live="polite">
      <div className="state-card__icon state-card__icon--pulse" />
      <h2>Şube verileri yükleniyor</h2>
      <p>Resmi veri kaynağı taranıyor ve harita için hazırlanıyor.</p>
      <div className="state-skeleton">
        <span />
        <span />
        <span />
      </div>
    </section>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <section className="state-card state-card--error" role="alert">
      <div className="state-card__icon">!</div>
      <h2>Harita verisi alınamadı</h2>
      <p>{message}</p>
      <button type="button" className="button button--primary" onClick={onRetry}>
        Yeniden dene
      </button>
    </section>
  );
}

export function EmptyState() {
  return (
    <section className="state-card">
      <div className="state-card__icon">0</div>
      <h2>Gösterilecek şube bulunamadı</h2>
      <p>Veri kaynağı boş geldi veya tüm kayıtlar filtre dışı kaldı.</p>
    </section>
  );
}
