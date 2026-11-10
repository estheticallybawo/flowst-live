export default function Loading() {
  return (
    <aside
      className="flowst-loading-screen flowst-loading-screen--suspense"
      role="status"
      aria-live="polite"
      aria-label="Loading Flowst experience"
    >
      <div className="flowst-loading-card">
        <div className="flowst-loading-mark-wrap">
          <div className="flowst-loading-halo" aria-hidden="true" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/brand/flowst-mark-blue.png"
            alt="Flowst Emblem"
            width={58}
            height={58}
            className="flowst-loading-mark"
          />
        </div>
        <h2 className="flowst-loading-brand">Flowst</h2>
        <span className="flowst-loading-badge">The Flowst Experience</span>
        <div className="flowst-loading-bar-track" aria-hidden="true">
          <div className="flowst-loading-bar-fill" />
        </div>
        <p className="flowst-loading-tagline">
          Raising the ceiling on what’s possible for the next generation
        </p>
        <span className="sr-only">Loading Flowst experience…</span>
      </div>
    </aside>
  );
}
