import "./App.css";
import ProductSection from "./components/ProductSection";
import { FetchHttpClient } from "./http/fetchHttpClient";
import { HttpProductRepository } from "./repositories/httpProductRepository";

const repository = new HttpProductRepository(new FetchHttpClient());

function App() {
  return <ProductSection repository={repository} />;
}

export default App;
