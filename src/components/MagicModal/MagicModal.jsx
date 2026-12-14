import './MagicModal.css';

function MagicModal({ isOpen, onClose, response }) {
  if (!isOpen) return null;

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  return (
    <div
      className="magic-modal__overlay"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="magic-modal-title"
    >
      <div
        className="magic-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="magic-modal-title" className="magic-modal__title">
          Murphy Says…
        </h2>
        <div className="magic-modal__response">
          <p className="magic-modal__response-text">{response}</p>
        </div>
        <button
          className="magic-modal__close btn"
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          autoFocus
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default MagicModal;
