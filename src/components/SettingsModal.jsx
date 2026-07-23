function SettingsModal({ closeModal }) {
  return (
    <div className="modal-overlay">
      <div className="settings-modal">
        <h2>💰 FinanceTracker</h2>

        <p><strong>Version:</strong> 1.0</p>

        <p><strong>Developed Using:</strong></p>
        <p>React + Vite</p>

        <hr />

        <h3>Features</h3>

        <ul>
          <li>✔ Income & Expense Tracking</li>
          <li>✔ Dashboard</li>
          <li>✔ Charts</li>
          <li>✔ CSV Export</li>
          <li>✔ Dark Mode</li>
          <li>✔ Local Storage</li>
        </ul>

        <button onClick={closeModal}>
          Close
        </button>
      </div>
    </div>
  );
}

export default SettingsModal;