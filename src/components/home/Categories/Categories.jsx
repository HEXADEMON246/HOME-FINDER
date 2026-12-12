import { Link } from "react-router-dom";
import { Home, Building2, Map, ArrowRight } from "lucide-react";
import SectionHeader from "../../common/SectionHeader/SectionHeader";
import { categories } from "../../../utils/data";
import "./Categories.css";

const iconMap = {
  home: Home,
  building: Building2,
  "building-2": Building2,
  map: Map,
};

const Categories = () => {
  return (
    <section className="property-categories section-padding">
      <div className="container">
        <SectionHeader
          subtitle="EXPLORE PROPERTIES"
          title="Find a Home That Fits Your Lifestyle"
          description="Browse through our property categories and discover a space that matches your needs and budget."
          action={
            <Link to="/properties" className="btn btn-outline">
              View All Properties
            </Link>
          }
          align="left"
        />

        <div className="categories-grid">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Home;
            return (
              <Link
                key={cat.name}
                to={`/properties?propertyType=${encodeURIComponent(cat.name)}`}
                className="category-card"
              >
                <div className="category-icon">
                  <Icon size={28} />
                </div>
                <h3>{cat.name}</h3>
                <p>{cat.description}</p>
                <span className="category-count">
                  {cat.count} listings <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Categories;
