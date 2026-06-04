// src/ProductPage.tsx  — 모든 게 여기 있다
import { useState } from "react";
import useProducts from "./hooks/feature/useProducts";
import useAddProduct from "./hooks/feature/useAddProduct";
import { checkValidProduct } from "./libs";
import useDeleteProduct from "./hooks/feature/useDeleteProduct";

// interface Product {
//   id: number;
//   name: string;
//   price: number;
// }

export default function ProductSection() {
  const { data: products } = useProducts();
  const { mutate: addProduct } = useAddProduct();
  const { mutate: deleteProduct } = useDeleteProduct();

  // 사용자 입력 => 추상화는 나중에~~~~~~
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  // 에러 메시지
  const [error, setError] = useState("");

  const handleAdd = async () => {
    // 입력 검증 - 도메인 로직
    const { status, message } = checkValidProduct(name, Number(price));

    if (status === "error") {
      setError(message);
      return;
    }

    setError("");

    // 서버에 추가 요청
    addProduct(
      { name, price },
      {
        onError: (err) => {
          setError("상품 추가에 실패했습니다");
        },
      },
    );

    setName("");
    setPrice("");
  };

  const handleDelete = async (id: number) => {
    deleteProduct(
      { id },
      {
        onSuccess: () => {
          // 성공 시 UI 업데이트 - 캐시 무효화
          // setProducts((prev) => prev.filter((product) => product.id !== id));
        },
        onError: (err) => {
          setError("상품 삭제에 실패했습니다");
        },
      },
    );
  };

  // if (!products) {
  //   // 로딩 상태 추가하기
  //   return <p>상품을 불러오는 중...</p>;
  // }

  return (
    <div>
      <>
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
      </>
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
