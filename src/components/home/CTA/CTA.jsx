import { Link } from "react-router-dom";
import "./CTA.css";

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-card">
          <span className="section-subtitle">YOUR NEXT HOME IS CLOSER</span>
          <h2>Ready to Find a Place You&apos;ll Love?</h2>
          <p>
            Start exploring properties today and take the next step towards
            finding a place that feels like home.
          </p>
          <div className="cta-actions">
            <Link to="/properties" className="btn btn-primary">
              Explore Properties
            </Link>
            <Link to="/about" className="btn btn-outline cta-outline">
              Learn More
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
