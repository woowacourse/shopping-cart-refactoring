import "./App.css";
import ProductSection from "./components/ProductSection";
import { HttpProductRepository } from "./repositories/httpProductRepository";

const repository = new HttpProductRepository();

function App() {
  return <ProductSection repository={repository} />;
}

export default App;
