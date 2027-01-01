import { useState, Fragment } from "react";

import { INITIAL_ITEMS } from "../data/products";

import { MIN_QUANTITY, MAX_QUANTITY } from "../constants/cart";

import ProductItem from "./ProductItem";
import CartSummary from "./CartSummary";
function ShoppingCart() {
  const [items, setItems] = useState(INITIAL_ITEMS);
  const flexStyle = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "10px",
  };

  // Derived state
  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  // Update product quantity
  const updateQuantity = (id, delta) => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id !== id) return item;

        const newQuantity = item.quantity + delta;

        if (newQuantity < MIN_QUANTITY || newQuantity > MAX_QUANTITY) {
          return item;
        }

        return {
          ...item,
          quantity: newQuantity,
        };
      }),
    );
  };

  // Reset all quantities
  const resetQuantities = () => {
    setItems((prevItems) => {
      return prevItems.map((item) => ({
        ...item,
        quantity: MIN_QUANTITY,
      }));
    });
  };

  return (
    <main>
      <h2>Shopping Cart ({totalQuantity} items)</h2>

      {items.map((item, index) => (
        <Fragment key={item.id}>
          <ProductItem item={item} onUpdateQuantity={updateQuantity} />
          {index < items.length - 1 && <hr />}
        </Fragment>
      ))}

      <hr />

      <CartSummary
        totalPrice={totalPrice}
        totalQuantity={totalQuantity}
        onResetQuantities={resetQuantities}
      />
    </main>
  );
}

export default ShoppingCart;
