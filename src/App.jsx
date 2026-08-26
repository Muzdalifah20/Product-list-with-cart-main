// import heroImg from './assets/hero.png'
import "./App.css";
import Cards from "./components/cards/Cards";
import Cart from "./components/cart/Cart";
import cardsData from "./assets/data/data.json";
// import cartDecreaseIcon from "assets/images/icon-decrement-quantity.svg";
// import cartDecreaseIcon from "./assets/images/icon-decrement-quantity.svg";
// import cartIncreaseIcon from "./assets/images/icon-increment-quantity.svg";
import { useState } from "react";

import "./components/cards/cards.css";

function App() {
  const [quantities, setQuantities] = useState({});
  const [isOrderConfirmed, setIsOrderConfirmed] = useState(false);

  function handleIncrease(id) {
    setQuantities((prevQuantities) => ({
      ...prevQuantities,
      [id]: (prevQuantities[id] || 0) + 1,
    }));
  }

  function handleDecrease(id) {
    setQuantities((prevQuantities) => {
      const currQuantity = prevQuantities[id] || 0;
      return { ...prevQuantities, [id]: Math.max(currQuantity - 1, 0) };
    });
  }

  const handleRemove = (id) =>
    // // method1
    // setQuantities((prevQuantites) => ({ ...prevQuantites, [id]: 0 }));

    // method2
    setQuantities((prevQuantities) => {
      const copy = { ...prevQuantities };
      delete copy[id];
      return copy;
    });

  function handleConfirmedOrder() {
    setIsOrderConfirmed(true);
  }

  function handleStartNewOrder() {
    setIsOrderConfirmed(false);
    setQuantities({});
  }
  return (
    <>
      <h1 className="visually-hidden">Welcome to the The Dessert Website</h1>

      <main className="wrapper">
        <div className="dashboard">
          <section>
            <h2>Dessert</h2>
            <Cards
              cardsData={cardsData}
              onDecrease={handleDecrease}
              onIncrease={handleIncrease}
              quantities={quantities}
            />
          </section>
          <section className="cart">
            <Cart
              quantities={quantities}
              cardsData={cardsData}
              onRemove={handleRemove}
              onConfirmOrder={handleConfirmedOrder}
              onStartNewOrder={handleStartNewOrder}
              isOrderConfirmed={isOrderConfirmed}
            />
          </section>
        </div>
      </main>
    </>
  );
}

// function item() {
//   return (
//     <li className="card">
//       <div className="card__image-div">
//         <picture className="card__picture">
//           <source
//             media="(min-width: 80rem)"
//             srcSet={cardsData[0].image.desktop}
//             width="502"
//             height="480"
//           />

//           <source
//             media="(min-width: 43.75rem)"
//             srcSet={cardsData[0].image.tablet}
//             width="427"
//             height="424"
//           />

//           <img
//             className="card__image"
//             src={cardsData[0].image.mobile}
//             alt={name}
//             width="654"
//             height="424"
//           />
//         </picture>
//         <div className="card__btn-div"></div>
//         <div className="cart__act-btn">
//           <button className="card__btn-decrease" onClick={handleDecrease}>
//             <img
//               src={cartDecreaseIcon}
//               alt="decrease item"
//               width={10}
//               height={2}
//             />
//           </button>
//           <p>{counter}</p>

//           <button className="card__btn-increase" onClick={handleIncrease}>
//             <img
//               src={cartIncreaseIcon}
//               alt="increase item"
//               width={10}
//               height={10}
//             />
//           </button>
//         </div>
//       </div>
//       <p>{counter}</p>
//       <div className="card__content">
//         <h3 className="card__category">{cardsData[0].category}</h3>
//         <p className="card__title">{cardsData[0].name}</p>
//         <p className="card__price">${cardsData[0].price.toFixed(2)}</p>
//       </div>
//     </li>
//   );
// }

export default App;
