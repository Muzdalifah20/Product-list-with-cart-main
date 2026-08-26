# Frontend Mentor - Product list with cart

This is my solution to the [Product list with cart challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/product-list-with-cart-5MmqLVAp_d).

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

### The challenge

Users should be able to:

- Add items to the cart and remove them
- Increase/decrease the number of items in the cart
- See an order confirmation modal when they click **"Confirm Order"**
- Reset their selections when they click **"Start New Order"**
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./src/assets/design/product-list-screenshot.png)

### Links

- Solution URL: [https://github.com/Muzdalifah20/Product-list-with-cart-main]
- Live Site URL: [https://muzdalifah20.github.io/Product-list-with-cart-main]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox & CSS Grid
- Mobile‑first responsive design
- [React](https://reactjs.org/)

### What I learned

- How to manage cart state with `useState` and keep a single source of truth for quantities.
- How to conditionally render a modal overlay for the order confirmation.
- How to make the modal accessible (basic ARIA).
- How to structure components (`Cards`, `Card`, `Counter`, `Cart`, `CartItem`) for clarity.

### Continued development

- Improve animation/transition for the modal (enter/exit).

### Useful resources

- [MDN – Dialog and modal patterns](https://developer.mozilla.org/)
- [React docs – Conditional rendering](https://react.dev/)  


### AI Collaboration

I used an AI assistant (Perplexity) to help with:

- Writing and simplifying this README file.
- Implementing the **“Confirm Order”** and **“Start New Order”** flow.
- Creating the overlay and modal behavior (positioning, scroll, and basic accessibility).

AI helped me debug issues with the modal overlay and suggested patterns for conditional rendering and focus management. I reviewed and adapted all suggestions to fit my code and design.

## Author

- Frontend Mentor - [@Muzdalifah20] (https://www.frontendmentor.io/profile/Muzdalifah20)
- GitHub - [@MuzdalifahDev] (https://github.com/Muzdalifah20)

## Acknowledgments

- Thanks to the Frontend Mentor community for design inspiration.
- Thanks to the AI assistant for guidance on the modal overlay and README structure.
