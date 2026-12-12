import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowLeft,
  Phone,
  Mail,
} from "lucide-react";
import { properties } from "../utils/data";
import { formatPrice } from "../utils/format";
import "./PropertyDetail.css";

const PropertyDetail = () => {
  const { id } = useParams();
  const property = properties.find((p) => p.id === Number(id));

  if (!property) {
    return (
      <div className="property-detail not-found-detail">
        <div className="container">
          <h2>Property not found</h2>
          <p>The property you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/properties" className="btn btn-primary">
            Back to Properties
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="property-detail">
      <div className="container">
        <Link to="/properties" className="back-link">
          <ArrowLeft size={18} /> Back to Properties
        </Link>

        <div className="detail-grid">
          <div className="detail-main">
            <div className="detail-image">
              <img src={property.image} alt={property.title} />
              <div className="detail-badges">
                {property.featured && (
                  <span className="badge badge-featured">Featured</span>
                )}
                <span
                  className={`badge ${
                    property.purpose === "For Rent"
                      ? "badge-rent"
                      : "badge-sale"
                  }`}
                >
                  {property.purpose}
                </span>
              </div>
            </div>

            <div className="detail-content">
              <div className="detail-location">
                <MapPin size={16} />
                {property.location}
              </div>
              <h1>{property.title}</h1>
              <p className="detail-type">{property.type}</p>

              <div className="detail-meta">
                {property.beds > 0 && (
                  <span>
                    <BedDouble size={18} /> {property.beds} Beds
                  </span>
                )}
                {property.baths > 0 && (
                  <span>
                    <Bath size={18} /> {property.baths} Baths
                  </span>
                )}
                <span>
                  <Maximize size={18} /> {property.area} sqm
                </span>
              </div>

              <div className="detail-description">
                <h3>Description</h3>
                <p>{property.description}</p>
              </div>
            </div>
          </div>

          <aside className="detail-sidebar">
            <div className="price-card">
              <span className="price-label">Price</span>
              <div className="price-value">
                {formatPrice(property.price)}
                {property.pricePeriod && (
                  <span className="period">{property.pricePeriod}</span>
                )}
              </div>
            </div>

            <div className="contact-card">
              <h3>Interested in this property?</h3>
              <p>
                Contact us to schedule an inspection or get more information.
              </p>
              <a href="tel:+2348000000000" className="btn btn-primary">
                <Phone size={18} /> Call Agent
              </a>
              <a href="mailto:info@homefinder.com" className="btn btn-outline">
                <Mail size={18} /> Send Email
              </a>
              <Link to="/contact" className="btn btn-secondary">
                Contact Form
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default PropertyDetail;
