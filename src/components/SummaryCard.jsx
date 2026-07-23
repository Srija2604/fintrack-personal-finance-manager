function SummaryCard({ title, amount, icon, className }) {
  return (
    <div className={`summary-card ${className}`}>
      <div className="card-icon">{icon}</div>

      <div className="card-content">
        <h4>{title}</h4>
        <h2>₹{amount}</h2>
      </div>
    </div>
  );
}

export default SummaryCard;