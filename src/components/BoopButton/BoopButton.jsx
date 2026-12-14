import './BoopButton.css';

function BoopButton({ onClick }) {
  return (
    <button
      className="boop-button btn btn--primary"
      type="button"
      onClick={onClick}
      aria-label="Boop Murphy's snoot"
    >
      Boop
    </button>
  );
}

export default BoopButton;
