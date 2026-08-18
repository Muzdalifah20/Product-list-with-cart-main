// import heroImg from './assets/hero.png'
import "./App.css";
import Cards from "./components/cards/Cards";
import Cart from "./components/cart/Cart";
import cardsData from "./assets/data/data.json";

function App() {
  return (
    <>
      <h1 className="visually-hidden">Welcome to the The Dessert Website</h1>
      <main className="wrapper">
        <div className="dashboard">
          <section>
            <h2>Dessert</h2>
            <Cards cardsData={cardsData} />
          </section>
          <section className="cart">
            <Cart />
          </section>
        </div>
      </main>
    </>
  );
}

export default App;
