



import React from "react";
import { Link } from "react-router-dom";

function ProductCardDetails({
  image,
  name,
  price,
  oldPrice,
  badge,
  onAction
}) {
  const product = { image, name, price, oldPrice };

  return (
    <div className="new-arrival-card">
      <div className="product-image-wrapper">

        {/* Product Badge */}
        {badge && (
          <span
            className={`product-badge ${
              badge === "HOT" ? "hot" : "discount"
            }`}
          >
            {badge}
          </span>
        )}

        <Link
          to="/shop-details"
          state={{ product }}
          className="product-image-link"
          aria-label={`View details for ${name}`}
        >
          <img src={image} alt={name} className="img-fluid" />
        </Link>

        {/* Hover Icons */}
        <div className="product-icons">

          {/* Quick View */}
          <button
            type="button"
            title="Quick View"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAction(product, "preview");
            }}
          >
            <i className="bi bi-search"></i>
          </button>

          {/* Add To Cart */}
          <button
            type="button"
            title="Add to Cart"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAction(product, "preview");
            }}
          >
            <i className="bi bi-cart-plus"></i>
          </button>

          {/* Shuffle / Quick View */}
          <button
            type="button"
            title="Quick View"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onAction(product, "preview");
            }}
          >
            <i className="bi bi-shuffle"></i>
          </button>

        </div>
      </div>

      <h6 className="mt-3">{name}</h6>

      <div>
        <span className="text-dark fw-bold">{price}</span>

        {oldPrice && (
          <span className="text-secondary text-decoration-line-through ms-2">
            {oldPrice}
          </span>
        )}
      </div>
    </div>
  );
}

export default ProductCardDetails;
