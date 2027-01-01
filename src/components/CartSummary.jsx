import '../style.css';


function CartSummary ({totalPrice, totalQuantity, onResetQuantities}){
    return(
        <section>
      <div className="flex-style">
        <h3>Total quantity</h3>
        <strong>{totalQuantity}</strong>
      </div>
        <div className="flex-style">
        <h3>Total Price</h3>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>

      <button onClick={onResetQuantities}>
        Reset Quantities
      </button>
      </section>
    )
}

export default CartSummary