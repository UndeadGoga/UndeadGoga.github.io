export function ApplicationLoading() {
  return (
    <div className="application-loading" role="status" aria-live="polite">
      <span className="loading-pulse" aria-hidden="true" />
      Loading application module…
    </div>
  );
}
