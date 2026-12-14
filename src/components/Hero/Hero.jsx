import './Hero.css';
import BoopButton from '../BoopButton/BoopButton';
import murphyImage from '../../assets/images/murphy-hedcut.webp';

function Hero({ onBoop }) {
  return (
    <section className="hero">
      <div className="container hero__inner">
        <div className="hero__text">
          <h1 className="hero__title">What Would Murphy Do?</h1>
          <p className="hero__tagline lead">Ask Murphy for guidance</p>
          <BoopButton onClick={onBoop} />
        </div>
        <div className="hero__murphy-container">
          <button
            className="hero__image-button"
            type="button"
            aria-label="Boop Murphy's nose"
            onClick={onBoop}
          >
            <img
              src={murphyImage}
              alt="Murphy, a black Labrador Retriever, in hedcut illustration style"
              className="hero__image"
              width="1280"
              height="1280"
              fetchPriority="high"
            />
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
