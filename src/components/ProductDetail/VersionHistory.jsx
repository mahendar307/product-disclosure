function VersionHistory({ versions }) {
  return (
    <section className="detail-section">
      <h2>Version History</h2>
      <ul>
        {versions.map((v) => (
          <li key={v.version}>
            {v.version} — {v.status} — {v.date}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default VersionHistory;
