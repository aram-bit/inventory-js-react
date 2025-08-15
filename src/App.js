import "./App.css";
import CategoryForm from "./components/CategoryForm.js";
import Navbar from "./components/Navbar.js";

function App() {
  return (
    <div >
      <div className="bg-slate-800 min-h-screen">
        <Navbar />
      <div className="container max-w-screen-sm mx-auto p-4">
        <CategoryForm />
      </div>
      </div>
    </div>
  );
}

export default App;
