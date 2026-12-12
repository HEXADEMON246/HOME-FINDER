import { Search, MapPin, Home, Building2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./SearchForm.css";

const SearchForm = ({ compact = false }) => {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [purpose, setPurpose] = useState("For Rent");
  const [propertyType, setPropertyType] = useState("Any Property");

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (purpose && purpose !== "Any") params.set("purpose", purpose);
    if (propertyType && propertyType !== "Any Property")
      params.set("propertyType", propertyType);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <form
      className={`search-form ${compact ? "search-form--compact" : ""}`}
      onSubmit={handleSubmit}
    >
      {!compact && (
        <div className="search-form-header">
          <div>
            <h2>Find Your Property</h2>
            <p>Search available properties in Nigeria</p>
          </div>
        </div>
      )}

      <div className="search-form-fields">
        <div className="form-group">
          <label htmlFor="location">Location</label>
          <div className="input-with-icon">
            <MapPin size={18} className="input-icon" />
            <input
              id="location"
              type="text"
              className="form-control"
              placeholder="Enter city or area"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="purpose">Purpose</label>
          <div className="input-with-icon">
            <Home size={18} className="input-icon" />
            <select
              id="purpose"
              className="form-control"
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
            >
              <option value="For Rent">For Rent</option>
              <option value="For Sale">For Sale</option>
              <option value="Any">Any</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="propertyType">Property Type</label>
          <div className="input-with-icon">
            <Building2 size={18} className="input-icon" />
            <select
              id="propertyType"
              className="form-control"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option value="Any Property">Any Property</option>
              <option value="Self Contain">Self Contain</option>
              <option value="Mini Flat">Mini Flat</option>
              <option value="Apartment">Apartment</option>
              <option value="Duplex">Duplex</option>
              <option value="House">House</option>
              <option value="Land">Land</option>
            </select>
          </div>
        </div>

        <button type="submit" className="btn btn-primary search-btn">
          <Search size={18} />
          Search Properties
        </button>
      </div>
    </form>
  );
};

export default SearchForm;
