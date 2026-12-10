import React, { useMemo, useRef, useState } from "react";
import CoffeeCard from "../components/CoffeeCard";
import { useStore } from "../context/StoreContext";

function Shop() {
  const { coffees, loading, error } = useStore();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedOrigins, setSelectedOrigins] = useState([]);
  const searchInputRef = useRef(null);

  // Derive unique origins from the loaded coffees for sidebar filter checkboxes
  const origins = useMemo(() => {
    const unique = new Set(coffees.map((c) => c.origin).filter(Boolean));
    return Array.from(unique);
  }, [coffees]);

  function handleOriginToggle(origin) {
    setSelectedOrigins((prev) =>
      prev.includes(origin)
        ? prev.filter((item) => item !== origin)
        : [...prev, origin]
    );
  }

  function handleClearFilters() {
    setSearchTerm("");
    setSelectedOrigins([]);
    searchInputRef.current?.focus();
  }

  const filteredCoffees = coffees.filter((coffee) => {
    const query = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !query ||
      coffee.name.toLowerCase().includes(query) ||
      coffee.description.toLowerCase().includes(query) ||
      coffee.origin.toLowerCase().includes(query);

    const matchesOrigin =
      selectedOrigins.length === 0 || selectedOrigins.includes(coffee.origin);

    return matchesSearch && matchesOrigin;
  });

  return (
    <section className="shop-layout">
      <aside className="shop-sidebar">
        <div className="search-box">
          <input
            ref={searchInputRef}
            type="text"
            aria-label="Search coffee"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="origin-filters">
          <h2>Origins</h2>
          {origins.map((origin) => (
            <label key={origin} className="filter-option">
              <input
                type="checkbox"
                checked={selectedOrigins.includes(origin)}
                onChange={() => handleOriginToggle(origin)}
              />
              <span>{origin}</span>
            </label>
          ))}
        </div>

        {(searchTerm || selectedOrigins.length > 0) && (
          <button
            type="button"
            className="clear-btn"
            onClick={handleClearFilters}
          >
            Clear Filters
          </button>
        )}
      </aside>

      <div className="shop-main">
        {loading && <p className="status-text">Loading coffees...</p>}
        {error && <p className="error-text">{error}</p>}
        {!loading && !error && filteredCoffees.length === 0 && (
          <p className="status-text">No coffees match your search.</p>
        )}
        <div className="coffee-grid">
          {filteredCoffees.map((coffee) => (
            <CoffeeCard key={coffee.id} coffee={coffee} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Shop;
