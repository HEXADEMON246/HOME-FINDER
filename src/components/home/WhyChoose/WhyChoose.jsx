import {
  ShieldCheck,
  Search,
  Info,
  CalendarCheck,
} from "lucide-react";
import SectionHeader from "../../common/SectionHeader/SectionHeader";
import { whyChoose } from "../../../utils/data";
import "./WhyChoose.css";

const iconMap = {
  shield: ShieldCheck,
  search: Search,
  info: Info,
  calendar: CalendarCheck,
};

const WhyChoose = () => {
  return (
    <section className="why-choose section-padding">
      <div className="container">
        <SectionHeader
          subtitle="WHY CHOOSE HOMEFINDER"
          title="Your Journey to Finding the Right Property Starts Here."
          description="We make property discovery easier by bringing useful listings, property information and inspection requests together in one place."
        />

        <div className="why-grid">
          {whyChoose.map((item) => {
            const Icon = iconMap[item.icon] || Info;
            return (
              <div key={item.title} className="why-card">
                <div className="why-icon">
                  <Icon size={26} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
