function Skeleton({ rows = 3 }) {
  return (
    <>
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="product-list__row skeleton-row"
        >
          <div className="skeleton-block" />
          <div className="skeleton-block" />
          <div className="skeleton-block" />
          <div className="skeleton-block small" />
          <div className="skeleton-block" />
        </div>
      ))}
    </>
  );
}

export default Skeleton;
