import cartDecreaseIcon from "../../assets/images/icon-decrement-quantity.svg";
import cartIncreaseIcon from "../../assets/images/icon-increment-quantity.svg";

const Counter = ({ id, onDecrease, onIncrease, quantities }) => {
  function handleDecrease() {
    onDecrease(id);
  }

  function handleIncrease() {
    onIncrease(id);
  }

  return (
    <div className="card__act-btn">
      <button
        aria-label={`Decrease quantity for item ${id}`}
        className="card__btn-decrease"
        onClick={handleDecrease}
      >
        <img
          src={cartDecreaseIcon}
          alt=""
          width={10}
          height={2}
          aria-hidden="true"
        />
      </button>
      <p>{quantities[id]}</p>

      <button
        className="card__btn-increase"
        onClick={handleIncrease}
        aria-label={`Increase quantity for item ${id}`}
      >
        <img
          src={cartIncreaseIcon}
          alt=""
          width={10}
          height={10}
          aria-hidden="true"
        />
      </button>
    </div>
  );
};

export default Counter;
