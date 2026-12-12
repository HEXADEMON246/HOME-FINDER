import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import PropertyCard from "../components/common/PropertyCard/PropertyCard";
import SectionHeader from "../components/common/SectionHeader/SectionHeader";
import { useProperties } from "../hooks/useProperties";
import "./Properties.css";

const Properties = () => {
  const [searchParams] = useSearchParams();
  const {
    properties,
    filters,
    searchTerm,
    setSearchTerm,
    updateFilter,
    resetFilters,
    setFilters,
  } = useProperties();

  useEffect(() => {
    const location = searchParams.get("location") || "";
    const purpose = searchParams.get("purpose") || "";
    const propertyType = searchParams.get("propertyType") || "";
    setFilters({ location, purpose, propertyType });
  }, [searchParams, setFilters]);

  return (
    <div className="properties-page">
      <div className="properties-hero">
        <div className="container">
          <SectionHeader
            subtitle="BROWSE LISTINGS"
            title="Find Your Perfect Property"
            description="Explore our full collection of homes, apartments, and land across Nigeria."
          />
        </div>
      </div>

      <div className="container properties-content">
        <aside className="properties-sidebar">
          <div className="sidebar-header">
            <h3>
              <SlidersHorizontal size={18} /> Filters
            </h3>
            <button className="reset-btn" onClick={resetFilters}>
              Reset
            </button>
          </div>

          <div className="filter-group">
            <label>Search</label>
            <div className="input-with-icon">
              <Search size={16} className="input-icon" />
              <input
                type="text"
                className="form-control"
                placeholder="Search properties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-group">
            <label>Location</label>
            <input
              type="text"
              className="form-control"
              placeholder="City or area"
              value={filters.location}
              onChange={(e) => updateFilter("location", e.target.value)}
            />
          </div>

          <div className="filter-group">
            <label>Purpose</label>
            <select
              className="form-control"
              value={filters.purpose}
              onChange={(e) => updateFilter("purpose", e.target.value)}
            >
              <option value="">Any</option>
              <option value="For Rent">For Rent</option>
              <option value="For Sale">For Sale</option>
            </select>
          </div>

          <div className="filter-group">
            <label>Property Type</label>
            <select
              className="form-control"
              value={filters.propertyType}
              onChange={(e) => updateFilter("propertyType", e.target.value)}
            >
              <option value="">Any Property</option>
              <option value="Self Contain">Self Contain</option>
              <option value="Mini Flat">Mini Flat</option>
              <option value="Apartment">Apartment</option>
              <option value="Duplex">Duplex</option>
              <option value="House">House</option>
              <option value="Land">Land</option>
            </select>
          </div>
        </aside>

        <div className="properties-main">
          <div className="properties-toolbar">
            <p>
              Showing <strong>{properties.length}</strong> properties
            </p>
            {(filters.location ||
              filters.purpose ||
              filters.propertyType ||
              searchTerm) && (
              <button className="clear-filters" onClick={resetFilters}>
                <X size={14} /> Clear filters
              </button>
            )}
          </div>

          {properties.length > 0 ? (
            <div className="properties-grid">
              {properties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <h3>No properties found</h3>
              <p>Try adjusting your filters or search terms.</p>
              <button className="btn btn-primary" onClick={resetFilters}>
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Properties;
