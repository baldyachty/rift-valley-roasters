import React from "react";
import { Link } from "react-router-dom";

function CoffeeCard({ coffee }) {
  const { id, name, description, origin, price } = coffee;

  return (
    <article className="coffee-card" data-testid="coffee-card">
      <h3>{name}</h3>
      <p className="coffee-desc">{description}</p>
      <p className="coffee-origin">{origin}</p>
      <p className="coffee-price">Ksh {Number(price).toFixed(2)}</p>
      <Link to={`/shop/${id}`} className="card-link">
        View Details
      </Link>
    </article>
  );
}

export default CoffeeCard;
