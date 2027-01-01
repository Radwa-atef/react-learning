
import '../style.css';

function QuantitySelector ({ min, max, value, onDecrease, onIncrease }) {
    return (
            <div className="flex-style">
          <button
            onClick={onDecrease}
            disabled={value <= min}
          >
            -
          </button>

          <span>{value}</span>

          <button
            onClick={onIncrease}
            disabled={value >= max}
          >
            +
          </button>
          </div>
    )
}

export default QuantitySelector