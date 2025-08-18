import { useState } from "react";
import "./App.css";
import CategoryForm from "./components/CategoryForm.js";
import Navbar from "./components/Navbar.js";
import ProductsForm from "./components/ProductsForm.js";

function App() {
    const [categories, setCategories] = useState([]);

  return (
    <div >
      <div className="bg-slate-800 min-h-screen">
        <Navbar />
      <div className="container max-w-screen-sm mx-auto p-4">
        <CategoryForm categories={categories} setCategories={setCategories}/>
        <ProductsForm categories={categories}/>
      </div>
      </div>
    </div>
  );
}

export default App;
