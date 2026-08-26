import "./cart.css";
import emptyCartImage from "../../assets/images/illustration-empty-cart.svg";
import orderConfirmedImage from "../../assets/images/icon-order-confirmed.svg";
import removeItemImage from "../../assets/images/icon-remove-item.svg";
import carbonNeutralImage from "../../assets/images/icon-carbon-neutral.svg";

const Cart = ({
  quantities,
  cardsData,
  onRemove,
  onConfirmOrder,
  onStartNewOrder,
  isOrderConfirmed,
}) => {
  const cartQuantity = Object.values(quantities).reduce(
    (sum, num) => sum + num,
    0,
  );

  const isCartEmpty = cartQuantity == 0;
  const newCartData = cardsData.filter((item) => {
    return item.id in quantities && quantities[item.id] > 0;
  });

  const total = newCartData
    .map((item) => quantities[item.id] * item.price)
    .reduce((sum, subTotal) => sum + subTotal, 0);

  if (isOrderConfirmed) {
    return (
      <div
        className="order-confirmed-overlay"
        role="dialog"
        aria-modal="true"
        aria-labelledby="order-confirmed-title"
      >
        <div className="order-confirmed">
          <div>
            <img
              src={orderConfirmedImage}
              alt=""
              width={48}
              height={48}
              aria-hidden="true"
            />
            <h3 id="order-confirmed-title">Order Confirmed</h3>
            <p>We hope you enjoy your food!</p>
          </div>
          <div className="order-confirmed__details">
            <ul className="items">
              {newCartData.map((item) => (
                <li className="item">
                  <div className="item__content">
                    <img
                      className="item__image"
                      width="48"
                      height="48"
                      src={item.image.thumbnail}
                      alt=""
                      aria-hidden="true"
                    />
                    <div className="item__details">
                      <h4 className="item__title">{item.name}</h4>
                      <p className="item__calc">
                        <span className="item__count">
                          {quantities[item.id]}x
                        </span>
                        <span className="item__price">
                          @{item.price.toFixed(2)}
                        </span>
                      </p>
                    </div>
                  </div>
                  <p className="item__total">
                    ${(quantities[item.id] * item.price).toFixed(2)}
                  </p>
                </li>
              ))}
            </ul>
            <div className="cart__total-div">
              <h4>order total</h4>

              <p>${total.toFixed(2)}</p>
            </div>
          </div>
          <button className="cart__confirm-btn" onClick={onStartNewOrder}>
            Start New Order
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <h3 className="cart__amount">Your cart ({cartQuantity})</h3>
      {isCartEmpty && (
        <div className="cart__empty-div">
          <img
            src={emptyCartImage}
            alt=""
            width={128}
            height={128}
            aria-hidden="true"
          />
          <p>Your added items will appear here</p>
        </div>
      )}
      {!isCartEmpty ? (
        <div className="cart__full-div">
          <ul className="items">
            {newCartData.map((item) => (
              <CartItem
                key={item.id}
                {...item}
                id={item.id}
                quantities={quantities}
                onRemove={onRemove}
              />
            ))}
          </ul>
          <div className="cart__total-div">
            <h4>order total</h4>

            <p>${total.toFixed(2)}</p>
          </div>
          <div className="cart__carbon-neutral-div">
            <img
              src={carbonNeutralImage}
              alt=""
              width="21"
              height="20"
              aria-hidden="true"
            />
            <p>
              This is <strong>carbon-neutral</strong> delivery
            </p>
          </div>
          <button className="cart__confirm-btn" onClick={onConfirmOrder}>
            confirm order
          </button>
        </div>
      ) : null}
    </>
  );
};

const CartItem = ({ name, price, id, quantities, onRemove }) => {
  return (
    <li className="item">
      <div className="item__content">
        <h4 className="item__title">{name}</h4>
        <p className="item__calc">
          <span className="item__count">{quantities[id]}x</span>
          <span className="item__price">@{price.toFixed(2)}</span>
          <span className="item__total">
            ${(quantities[id] * price).toFixed(2)}
          </span>
        </p>
      </div>
      {/* onclick remove item */}
      <RemoveItemButton onRemove={onRemove} id={id} />
    </li>
  );
};

const RemoveItemButton = ({ onRemove, id }) => {
  function handleRemove() {
    onRemove(id);
  }
  return (
    <button
      className="item__remove-btn"
      onClick={handleRemove}
      aria-label={`Remove${id}`}
    >
      <img
        src={removeItemImage}
        alt=""
        width="10"
        height="10"
        aria-hidden="true"
      />
    </button>
  );
};

export default Cart;
