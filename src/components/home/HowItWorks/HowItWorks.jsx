import SectionHeader from "../../common/SectionHeader/SectionHeader";
import { howItWorks } from "../../../utils/data";
import "./HowItWorks.css";

const HowItWorks = () => {
  return (
    <section className="how-it-works section-padding">
      <div className="container">
        <SectionHeader
          subtitle="SIMPLE PROCESS"
          title="How HomeFinder Works"
          description="Finding your next home doesn't have to be complicated. Follow these three simple steps."
        />

        <div className="steps-grid">
          {howItWorks.map((item) => (
            <div key={item.step} className="step-card">
              <span className="step-number">{item.step}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
