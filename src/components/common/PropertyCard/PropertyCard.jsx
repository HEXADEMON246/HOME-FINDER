import { Link } from "react-router-dom";
import { MapPin, BedDouble, Bath, Maximize, ArrowRight } from "lucide-react";
import { formatPrice } from "../../../utils/format";
import "./PropertyCard.css";

const PropertyCard = ({ property }) => {
  const {
    id,
    title,
    type,
    purpose,
    price,
    pricePeriod,
    location,
    beds,
    baths,
    area,
    featured,
    image,
  } = property;

  return (
    <article className="property-card">
      <div className="property-card-image">
        <img src={image} alt={title} loading="lazy" />
        <div className="property-card-badges">
          {featured && <span className="badge badge-featured">Featured</span>}
          <span
            className={`badge ${
              purpose === "For Rent" ? "badge-rent" : "badge-sale"
            }`}
          >
            {purpose}
          </span>
        </div>
      </div>

      <div className="property-card-body">
        <div className="property-card-location">
          <MapPin size={14} />
          <span>{location}</span>
        </div>

        <h3 className="property-card-title">
          <Link to={`/properties/${id}`}>{title}</Link>
        </h3>

        <p className="property-card-type">{type}</p>

        <div className="property-card-meta">
          {beds > 0 && (
            <span>
              <BedDouble size={15} /> {beds} Beds
            </span>
          )}
          {baths > 0 && (
            <span>
              <Bath size={15} /> {baths} Baths
            </span>
          )}
          <span>
            <Maximize size={15} /> {area} sqm
          </span>
        </div>

        <div className="property-card-footer">
          <div className="property-card-price">
            <span className="price">{formatPrice(price)}</span>
            {pricePeriod && <span className="period">{pricePeriod}</span>}
          </div>
          <Link to={`/properties/${id}`} className="property-card-link">
            View Details <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default PropertyCard;
