import { Link } from "react-router-dom";
import SectionHeader from "../../common/SectionHeader/SectionHeader";
import PropertyCard from "../../common/PropertyCard/PropertyCard";
import { useProperties } from "../../../hooks/useProperties";
import "./Featured.css";

const Featured = () => {
  const { featuredProperties } = useProperties();

  return (
    <section className="featured-section section-padding">
      <div className="container">
        <SectionHeader
          subtitle="HANDPICKED FOR YOU"
          title="Featured Properties"
          description="Explore some of our best property listings, carefully selected to help you find your next home."
          action={
            <Link to="/properties" className="btn btn-outline">
              View All Properties
            </Link>
          }
          align="left"
        />

        <div className="featured-grid">
          {featuredProperties.slice(0, 6).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Featured;
