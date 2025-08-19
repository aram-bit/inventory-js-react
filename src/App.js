import { useState } from "react";
import "./App.css";
import CategoryForm from "./components/CategoryForm.js";
import Navbar from "./components/Navbar.js";
import ProductsForm from "./components/ProductsForm.js";
import ProductsList from "./components/ProductsList.js";

function App() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);

  return (
    <div>
      <div className="bg-slate-800 min-h-screen">
        <Navbar />
        <div className="container max-w-screen-sm mx-auto p-4">
          <CategoryForm categories={categories} setCategories={setCategories} />
          <ProductsForm categories={categories} products={products} setProducts={setProducts}/>
          <ProductsList  products={products} setProducts={setProducts}/>
        </div>
      </div>
    </div>
  );
}

export default App;
