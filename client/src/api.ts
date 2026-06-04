export const getProduct = async () => {
  return fetch("/products").then((res) => res.json());
};

export const postProduct = async (name: string, price: string) => {
  return await fetch("/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price: Number(price) }),
  });
};

export const deleteProduct = async (id: number) => {
  return await fetch(`/products/${id}`, { method: "DELETE" });
};
