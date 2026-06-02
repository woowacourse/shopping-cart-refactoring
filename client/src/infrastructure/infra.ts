export const infra = {
  fetchProducts: async () => {
    return await fetch("/products").then((res) => res.json());
  },
  postProduct: async (name, price) => {
    const res = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price: Number(price) }),
    });

    return await res.json();
  },
  deleteProduct: async (id) => {
    fetch(`/products/${id}`, { method: "DELETE" });
  },
};
