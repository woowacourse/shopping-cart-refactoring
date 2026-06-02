// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState } from "react";
import { useProductService } from "../Application/useProductService";
import { useError } from "../hooks/useError";

export default function ProductSection() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const { products, addProduct, deleteProduct } = useProductService();
  const { error, isValidAddProduct } = useError();

  const handleAddProduct = () => {
    addProduct(name, price);

    // 추가 실패한 경우는 return
    if (!isValidAddProduct(name, price)) return;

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
      <button onClick={handleAddProduct}>추가</button>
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
