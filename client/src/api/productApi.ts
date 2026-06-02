export const productApi = {
  post: (body: { name: string; price: string }) =>
    fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
  delete: (id: number) => fetch(`/products/${id}`, { method: "DELETE" }),
};
