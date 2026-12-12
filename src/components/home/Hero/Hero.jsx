import SearchForm from "../../common/SearchForm/SearchForm";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-content container">
        <div className="hero-text">
          <span className="hero-badge">FIND YOUR PERFECT PLACE</span>
          <h1>
            Find a Place You&apos;ll Love to{" "}
            <span className="highlight">Call Home.</span>
          </h1>
          <p className="hero-desc">
            Discover comfortable homes, apartments, and properties for rent or
            sale across Nigeria. Your next home is just a search away.
          </p>

          <div className="hero-stats">
            <div className="stat">
              <strong>1,200+</strong>
              <span>Properties</span>
            </div>
            <div className="stat">
              <strong>50+</strong>
              <span>Locations</span>
            </div>
            <div className="stat">
              <strong>500+</strong>
              <span>Happy Clients</span>
            </div>
          </div>
        </div>

        <div className="hero-search">
          <SearchForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
