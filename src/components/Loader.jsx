export default function Loader() {
  return (
    <div className="loader" role="status">
      <div className="loadring">
        <div className="spinner" aria-hidden="true" />
        <img src="/images/logo.png" alt="JCI Toul Kork" />
      </div>
      <div>Loading…</div>
    </div>
  );
}
