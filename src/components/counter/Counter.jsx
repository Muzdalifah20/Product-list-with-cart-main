import { useState } from "react";
import cartDecreaseIcon from "../../assets/images/icon-decrement-quantity.svg";
import cartIncreaseIcon from "../../assets/images/icon-increment-quantity.svg";

const Counter = ({ onIncrement, onDecrement }) => {
  const [counter, setCounter] = useState(0);

  function handleDecrease() {
    onDecrement(1);
    setCounter((prev) => {
      if (prev < 1) return;
      return prev - 1;
    });
  }

  function handleIncrease() {
    onIncrement(1);
    setCounter((next) => next + 1);
  }

  return (
    <div className="cart__act-btn">
      <button className="card__btn-decrease" onClick={handleDecrease}>
        <img src={cartDecreaseIcon} alt="decrease item" width={10} height={2} />
      </button>
      <p>{counter}</p>

      <button className="card__btn-increase" onClick={handleIncrease}>
        <img
          src={cartIncreaseIcon}
          alt="increase item"
          width={10}
          height={10}
        />
      </button>
    </div>
  );
};

export default Counter;
