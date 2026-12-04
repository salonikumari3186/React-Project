
import React, { useState } from "react";
import { Container, Table, Button } from "react-bootstrap";
// import "../scss/Wishlist.scss";

function Wishlist() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Red Rose Bouquet",
      image: "/src/assets/Pink_flower.png",
      price: 16,
    },
    {
      id: 2,
      name: "Pink Flower Tree",
      image: "/src/assets/Herar_desires.png",
      price: 18,
    },
    {
      id: 3,
      name: "Beautiful Flower",
      image: "/src/assets/lorem_flower.jpg",
      price: 20,
    },
  ]);

  const removeProduct = (id) => {
    setProducts(products.filter((item) => item.id !== id));
  };

  const handleAddToCart = (product) => {
    alert(`${product.name} added to cart`);
  };

  return (
    <Container className="wishlist-page py-5">

        <div className="shop-page-title text-center">
            <h2>Wishlist</h2>
            <p>
            <span>Home</span> &gt; Wishlist
            </p>
        </div>

      {products.length > 0 ? (
        <div className="table-responsive">
          <Table className="wishlist-table align-middle">

           <tbody>
            {products.map((item) => (
                <tr key={item.id}>
                <td>
                    <div className="d-flex align-items-center gap-3">
                    <button
                        className="wishlist-remove"
                        onClick={() => removeProduct(item.id)}
                    >
                        ×
                    </button>

                    <img
                        src={item.image}
                        alt={item.name}
                        className="wishlist-product-image"
                    />

                    <span>{item.name}</span>
                    </div>
                </td>

                <td>${item.price.toFixed(2)}</td>
                <td>
                    <span className="in-stock">In STOCK</span>
                </td>


                <td>
                    <Button
                    variant="secondary"
                    className="wishlist-cart-btn"
                    onClick={() => handleAddToCart(item)}
                    >
                    ADD TO CART
                    </Button>
                </td>
                </tr>
            ))}
            </tbody>
          </Table>
        </div>
      ) : (
        <p className="text-center">Your wishlist is empty.</p>
      )}

    </Container>
  );
}

export default Wishlist;
