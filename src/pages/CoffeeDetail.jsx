import React from "react";
import { Link, useParams } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function CoffeeDetail() {
  const { id } = useParams();
  const { coffees, loading } = useStore();

  const coffee = coffees.find((item) => String(item.id) === String(id));

  if (loading) {
    return (
      <section className="detail-page">
        <p className="status-text">Loading coffee details...</p>
      </section>
    );
  }

  if (!coffee) {
    return (
      <section className="detail-page">
        <div className="detail-card">
          <h2>Coffee not found</h2>
          <Link to="/shop" className="back-link">
            Back to Shop
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="detail-page">
      <div className="detail-card">
        <h2>{coffee.name}</h2>
        <p className="coffee-desc">{coffee.description}</p>
        <p className="coffee-origin">Origin: {coffee.origin}</p>
        <p className="coffee-price">Ksh {Number(coffee.price).toFixed(2)}</p>
        <Link to="/shop" className="back-link">
          Back to Shop
        </Link>
      </div>
    </section>
  );
}

export default CoffeeDetail;
