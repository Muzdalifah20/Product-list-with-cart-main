import "./cards.css";
import cartIcon from "../../assets/images/icon-add-to-cart.svg";
import Counter from "../counter/Counter";

const Cards = ({ cardsData, onDecrease, onIncrease, quantities }) => {
  return (
    <ul className="cards">
      {cardsData.map((item) => (
        <Card
          key={item.id}
          {...item}
          onDecrease={onDecrease}
          onIncrease={onIncrease}
          quantities={quantities}
        />
      ))}
    </ul>
  );
};

const Card = ({
  id,
  image,
  name,
  category,
  price,
  onDecrease,
  onIncrease,
  quantities,
}) => {
  let isCartEmpty = quantities[id] ? quantities[id] === 0 : true;

  return (
    <li className="card">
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
          {isCartEmpty ? (
            <button
              className="button card__btn"
              onClick={() => onIncrease(id)}
              aria-label={`Add ${name} to cart`}
            >
              <img
                src={cartIcon}
                className="card__btnIcon"
                alt=""
                width="20"
                height="20"
                aria-hidden="true"
              />
              <span>Add to cart</span>
            </button>
          ) : (
            <Counter
              onDecrease={onDecrease}
              onIncrease={onIncrease}
              id={id}
              quantities={quantities}
            />
          )}
        </div>
      </div>

      <div className="card__content">
        <h3 className="card__category">{category}</h3>
        <p className="card__title">{name}</p>
        <p className="card__price">${price.toFixed(2)}</p>
      </div>
    </li>
  );
};

export default Cards;
