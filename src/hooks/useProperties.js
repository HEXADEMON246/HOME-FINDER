import { useMemo, useState } from "react";
import { properties } from "../utils/data";

export const useProperties = (initialFilters = {}) => {
  const [filters, setFilters] = useState({
    location: "",
    purpose: "",
    propertyType: "",
    ...initialFilters,
  });

  const [searchTerm, setSearchTerm] = useState("");

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesLocation =
        !filters.location ||
        property.location.toLowerCase().includes(filters.location.toLowerCase());

      const matchesPurpose =
        !filters.purpose ||
        filters.purpose === "Any" ||
        property.purpose === filters.purpose;

      const matchesType =
        !filters.propertyType ||
        filters.propertyType === "Any Property" ||
        property.type === filters.propertyType;

      const matchesSearch =
        !searchTerm ||
        property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        property.type.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesLocation && matchesPurpose && matchesType && matchesSearch;
    });
  }, [filters, searchTerm]);

  const featuredProperties = useMemo(
    () => properties.filter((p) => p.featured),
    []
  );

  const updateFilter = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      location: "",
      purpose: "",
      propertyType: "",
    });
    setSearchTerm("");
  };

  return {
    properties: filteredProperties,
    allProperties: properties,
    featuredProperties,
    filters,
    searchTerm,
    setSearchTerm,
    updateFilter,
    resetFilters,
    setFilters,
  };
};

export default useProperties;
