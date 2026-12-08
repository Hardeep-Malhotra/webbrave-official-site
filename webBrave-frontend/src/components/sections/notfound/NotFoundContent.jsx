import { Link } from "react-router-dom";
import "./NotFoundContent.css";

export default function NotFoundContent() {
  return (
    <section className="not-found-page">
      <div className="not-found-orb not-found-orb-one" aria-hidden="true" />
      <div className="not-found-orb not-found-orb-two" aria-hidden="true" />

      <div className="not-found-inner">
        <div className="not-found-visual" aria-label="404 page not found">
          <span className="not-found-digit">4</span>
          <span className="not-found-zero">
            <span className="not-found-zero-core" />
          </span>
          <span className="not-found-digit">4</span>
          <span className="not-found-spark spark-one">✦</span>
          <span className="not-found-spark spark-two">✧</span>
          <span className="not-found-spark spark-three">✦</span>
        </div>

        <span className="not-found-eyebrow">
          <span /> ERROR 404
        </span>
        <h1>
          Looks like you took a <span>wrong turn.</span>
        </h1>
        <p className="not-found-description">
          The page you're looking for may have moved, been removed, or never
          existed. No worries — let's get you back on track.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="not-found-primary">
            <span aria-hidden="true">←</span> Back to homepage
          </Link>
          <Link to="/contact" className="not-found-secondary">
            Contact our team
          </Link>
        </div>

        <div className="not-found-help">
          <span className="not-found-help-icon">?</span>
          <span>Need a hand? We're just a message away.</span>
          <Link to="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
