import "./cards.css";
import cartIcon from "../../assets/images/icon-add-to-cart.svg";
import Counter from "../counter/Counter";

import Button from "../button/Button";
import { useEffect, useState } from "react";

const Cards = ({ cardsData }) => {
  let [counter, setCounter] = useState(0);
  return (
    <ul className="cards">
      {cardsData.map((item) => (
        <Card {...item} counter={counter} setCounter={setCounter} />
      ))}
    </ul>
  );
};

const Card = ({ image, name, category, price, counter, setCounter }) => {
  // [counter, setCounter] = useState(0);
  // function handleDecrease() {
  //   setCounter((prev) => {
  //     if (prev < 1) return;
  //     return prev - 1;
  //   });
  // }

  // function handleIncrease() {
  //   setCounter((next) => next + 1);
  // }

  function handleIncrement(value) {
    setCounter((prev) => prev + value);
  }
  function handleDecrement(value) {
    setCounter((prev) => prev - value);
  }
  return (
    <li key={name} className="card">
      <div className="card__image-div">
        <picture className="card__picture">
          <source
            media="(min-width: 80rem)"
            srcSet={image.desktop}
            width="502"
            height="480"
          />

          <source
            media="(min-width: 43.75rem)"
            srcSet={image.tablet}
            width="427"
            height="424"
          />

          <img
            className="card__image"
            src={image.mobile}
            alt={name}
            width="654"
            height="424"
          />
        </picture>
        <div className="card__btn-div">
          {/* <Button
          btnClassName="card__btn-add"
          cartBtnIcon={cartIcon}
          cardText="Add to cart"
          alt=""
           imageWidth={20}
            imageHeight={20}
        /> */}
        </div>
        <Counter
          // onDecrease={handleDecrease}
          // onIncrease={handleIncrease}
          // counter={counter}
          onIncrement={handleIncrement}
          onDecrement={handleDecrement}
        />
      </div>
      <p>{counter}</p>
      <div className="card__content">
        <h3 className="card__category">{category}</h3>
        <p className="card__title">{name}</p>
        <p className="card__price">${price.toFixed(2)}</p>
      </div>
    </li>
  );
};

export default Cards;

{
  /* <button className="button card__btn">
        <img
          src={cartIcon}
          className="card__btnIcon"
          alt=""
          width="20"
          height="20"
        />
        Add to cart
      </button> */
}
