function DisclosureSummary({ disclosure }) {
  return (
    <section className="detail-section">
      <h2>Disclosure Summary</h2>
      <p><strong>Declared by:</strong> {disclosure.declaredBy}</p>
      <p><strong>Declared on:</strong> {disclosure.declaredOn}</p>
      <p>
        <strong>Evidence attached:</strong>{" "}
        {disclosure.evidenceCount > 0
          ? `Yes (${disclosure.evidenceCount})`
          : "No"}
      </p>
    </section>
  );
}

export default DisclosureSummary;
