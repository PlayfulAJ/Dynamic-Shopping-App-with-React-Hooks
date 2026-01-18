import { useState } from "react";
import ProductList from "./components/ProductList";
import DarkModeToggle from "./components/DarkModeToggle";
import Cart from "./components/Cart";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [cart, setCart] = useState([]);
  const [category, setCategory] = useState("All"); 

  function addToCart(product) {
    setCart([...cart, product]);
  }

  return (
    <div className={darkMode ? "dark" : "light"}>
      <DarkModeToggle darkMode={darkMode} setDarkMode={setDarkMode} />

      <ProductList
        category={category}
        setCategory={setCategory}
        onAddToCart={addToCart}
      />

      <Cart cart={cart} />
    </div>
  );                            //struggling to impliment dark mode toggle
}

export default App;
