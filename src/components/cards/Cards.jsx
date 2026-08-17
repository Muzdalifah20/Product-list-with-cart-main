import cartData from "../../assets/data/data.json";
import "./cards.css";
import cartIcon from "../../assets/images/icon-add-to-cart.svg";

const Cards = () => {
  return (
    <ul className="cards">
      {cartData.map((item) => (
        // <li key={item.name} className="card">
        //   <div className="card__image-div">
        //     <picture className="card__picture">
        //       <source
        //         media="(min-width: 80rem)"
        //         srcSet={item.image.desktop}
        //         width="502"
        //         height="480"
        //       />

        //       <source
        //         media="(min-width: 43.75rem)"
        //         srcSet={item.image.tablet}
        //         width="427"
        //         height="424"
        //       />

        //       <img
        //         className="card__image"
        //         src={item.image.mobile}
        //         alt={item.name}
        //         width="654"
        //         height="424"
        //       />
        //     </picture>
        //     <button className="button card__btn">
        //       <img
        //         src={cartIcon}
        //         className="card__btnIcon"
        //         alt=""
        //         width="20"
        //         height="20"
        //       />
        //       Add to cart
        //     </button>
        //   </div>

        //   <div className="card__content">
        //     <h3 className="card__category">{item.category}</h3>
        //     <p className="card__title">{item.name}</p>
        //     <p className="card__price">${item.price.toFixed(2)}</p>
        //   </div>
        // </li>
        <Card {...item} />
      ))}
    </ul>
  );
};

const Card = ({ image, name, category, price }) => (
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
      <button className="button card__btn">
        <img
          src={cartIcon}
          className="card__btnIcon"
          alt=""
          width="20"
          height="20"
        />
        Add to cart
      </button>
    </div>

    <div className="card__content">
      <h3 className="card__category">{category}</h3>
      <p className="card__title">{name}</p>
      <p className="card__price">${price.toFixed(2)}</p>
    </div>
  </li>
);

export default Cards;
