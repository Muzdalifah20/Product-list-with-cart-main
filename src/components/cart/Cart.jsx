import "./cart.css";
import emptyCartImage from "../../assets/images/illustration-empty-cart.svg";

const Cart = () => (
  <>
    <h3 className="cart__amount">Your cart (0)</h3>
    <div className="cart__empty-div">
      <img src={emptyCartImage} alt="" width={128} height={128} />
      <p>Your added items will appear here</p>
    </div>
  </>
);

export default Cart;
