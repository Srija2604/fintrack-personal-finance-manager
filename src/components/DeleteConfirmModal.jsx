function DeleteConfirmModal({
  onCancel,
  onConfirm,
}) {
  return (
    <div className="modal-overlay">

      <div className="modal delete-modal">

        <h2>Delete Transaction</h2>

        <p>
          Are you sure you want to delete this transaction?
        </p>

        <div className="modal-buttons">

          <button
            type="button"
            onClick={onCancel}
          >
            Cancel
          </button>

          <button
            type="button"
            className="delete-btn"
            onClick={onConfirm}
          >
            Delete
          </button>

        </div>

      </div>
    </div>
  );
}

export default DeleteConfirmModal;