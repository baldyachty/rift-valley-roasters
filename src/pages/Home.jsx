import React from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function Home() {
  const { storeInfo, loading, error } = useStore();

  return (
    <section className="home-hero">
      <div className="hero-content">
        <h1>{storeInfo ? storeInfo.name : "Rift Valley Roasters"}</h1>
        <p className="hero-tagline">
          {storeInfo
            ? storeInfo.description
            : "Bold, bright Kenyan coffee from farm to cup."}
        </p>
        {storeInfo?.phone_number && (
          <p className="hero-phone">Call us: {storeInfo.phone_number}</p>
        )}
        {loading && <p className="status-text">Loading store info...</p>}
        {error && <p className="error-text">{error}</p>}
        <Link to="/shop" className="hero-cta">
          Browse Coffee
        </Link>
      </div>
    </section>
  );
}

export default Home;
