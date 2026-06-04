import { type apiInterface } from "./apiInterface";

export const fetchApi: apiInterface = {
  fetchDeleteProduct: async (id: number) => {
    await fetch(`/products/${id}`, { method: "DELETE" });
  },

  fetchProducts: async () => {
    const response = await fetch("/products");

    return response.json();
  },

  fetchAddProduct: async (body: { name: string; price: number }) => {
    const response = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    return response.json();
  },
};

// export const axiosAPI: apiInterface = {
// }
