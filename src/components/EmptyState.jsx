function EmptyState({ message = "Nothing to show." }) {
  return (
    <div className="empty-state">
      <h2>{message}</h2>
    </div>
  );
}

export default EmptyState;