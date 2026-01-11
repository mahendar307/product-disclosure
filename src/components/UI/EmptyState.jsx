function EmptyState() {
  return (
    <div className="empty-state" role="status" aria-live="polite">
      <p className="empty-title">No products found</p>
      <p className="empty-text">
        No disclosures match the selected filters. Try adjusting your search or
        filter criteria.
      </p>
    </div>
  );
}

export default EmptyState;
