export const getProducts = () => fetch("/products").then((res) => res.json());

interface AddProductParams {
  name: string;
  price: number;
}

export const addProduct = ({ name, price }: AddProductParams) =>
  fetch("/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price: Number(price) }),
  }).then((res) => res.json());

export const deleteProduct = (id: number) =>
  fetch(`/products/${id}`, { method: "DELETE" });

// => axios.get("/products").then((res) => res.data);
// 4xx 5xx 도 성공임. 기능 추가 필요.
