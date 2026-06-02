// src/ProductPage.tsx  — 모든 게 여기 있다
import { useEffect } from "react";
import { useProduct } from "./hooks/useProduct";
import { useProductHandler } from "./hooks/useProductHandler";

export interface Product {
  id: number;
  name: string;
  price: number;
}

export default function ProductSection() {
  const { products, fetchProducts, handleChangeProducts } = useProduct();
  const { error, handleAdd, handleDelete, name, price, setName, setPrice } =
    useProductHandler({
      handleChangeProducts,
    });

  useEffect(() => {
    fetchProducts();
  }, []);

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
            <button onClick={() => handleDelete(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
