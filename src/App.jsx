// import heroImg from './assets/hero.png'
import "./App.css";
import Cards from "./components/Cart/Cart";

function App() {
  return (
    <>
      <h1 className="visually-hidden">Welcome to the The Dessert Website</h1>
      <main className="wrapper">
        <section>
          <h2>Dessert</h2>
          <Cards />
        </section>
      </main>
    </>
  );
}

export default App;
