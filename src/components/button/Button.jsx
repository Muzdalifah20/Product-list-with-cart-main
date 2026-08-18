// import { useState } from "react";

const Button = ({
  btnClassName,
  cartBtnIcon,
  cardText,
  altText,
  imageWidth,
  imageHeight,
  onClick,
}) => {
  return (
    <button className={btnClassName}>
      <img
        src={cartBtnIcon}
        alt={altText}
        width={imageWidth}
        height={imageHeight}
        onClick={onClick}
      />
      {cardText}
    </button>
  );
};

export default Button;
