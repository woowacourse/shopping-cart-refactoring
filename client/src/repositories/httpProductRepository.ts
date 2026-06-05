import type { Product } from "../domain/product";
import type { ProductRepository } from "./productRepository";

export class HttpProductRepository implements ProductRepository {
  async getAll(): Promise<Product[]> {
    const res = await fetch("/products");
    return res.json();
  }

  async add(name: string, price: number): Promise<Product> {
    const res = await fetch("/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, price }),
    });
    return res.json();
  }

  async remove(id: number): Promise<void> {
    await fetch(`/products/${id}`, { method: "DELETE" });
  }
}
