// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState } from "react";
import useProduct from "./service/useProduct";
import useValidationError from "./service/useValidationError";
import { validateProduct } from "./domain/validators";
import { fetchApi } from "./infrastructure/fetchApi";

export default function ProductSection() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const priceToNumber = Number(price);

  const { error, checkError } = useValidationError(() =>
    validateProduct(name, priceToNumber),
  );

  const { products, addProduct, deleteProduct } = useProduct(
    name,
    priceToNumber,
    fetchApi,
  );

  const handleAdd = () => {
    checkError();
    addProduct();
    setName("");
    setPrice("");
  };

  return (
    <div>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="상품명"
      />
      <input
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        placeholder="가격"
        type="number"
      />
      <button onClick={handleAdd}>추가</button>
      {error && <p>{error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} — {product.price.toLocaleString()}원
            <button onClick={() => deleteProduct(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
