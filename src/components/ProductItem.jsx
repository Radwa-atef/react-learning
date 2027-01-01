import "../style.css";
import { MIN_QUANTITY, MAX_QUANTITY } from "../constants/cart";

import QuantitySelector from "./QuantitySelector";

function ProductItem({ item, onUpdateQuantity }) {
  return (
    <section className="product-item">
      <div>
        <h4>{item.name}</h4>
        <p>${item.price.toFixed(2)} per item</p>
      </div>

      <div className="flex-style">
        <p>Quantity</p>

        <QuantitySelector
          min={MIN_QUANTITY}
          max={MAX_QUANTITY}
          value={item.quantity}
          onDecrease={() => onUpdateQuantity(item.id, -1)}
          onIncrease={() => onUpdateQuantity(item.id, 1)}
        />
      </div>

      {item.quantity === MAX_QUANTITY && (
        <p className="maximum-quantity">Maximum quantity reached</p>
      )}

      <div className="flex-style">
        <span>Subtotal</span>
        <strong>${(item.price * item.quantity).toFixed(2)}</strong>
      </div>
    </section>
  );
}

export default ProductItem;
