// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState } from "react";
import useError from "./hooks/useError";
import useProductSection from "./hooks/useProductSection";

// ProductSection 내부에서 api를 호출하기 때문에 테스트가 어려울듯?
// 언제든지 변할 수 있는 도메인 규칙(ex. 상품명 글자 수 제한)이 중복으로 여러 컴포넌트에 명시되어있다면 변경에 용이하지 않음
// 상품에 대한 정보(price, name) 종류가 추가되면 상태, handle로직, ui 까지 모두 고쳐야 함

export default function ProductSection() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const { products, addProduct, handleDelete } = useProductSection(name, price);
  const { error, errorHandleAdd } = useError(name, price);

  const handleAdd = async () => {
    // 검증 실패시
    const isValid = errorHandleAdd();
    if (!isValid) return;

    // 검증 통과시
    await addProduct();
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
            <button onClick={() => handleDelete(product.id)}>삭제</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
