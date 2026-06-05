import type { Product } from "../domain/product";
import type { HttpClient } from "../http/httpClient";
import type { ProductRepository } from "./productRepository";

export class HttpProductRepository implements ProductRepository {
  constructor(private http: HttpClient) {}

  getAll(): Promise<Product[]> {
    return this.http.get("/products");
  }

  add(name: string, price: number): Promise<Product> {
    return this.http.post("/products", { name, price });
  }

  remove(id: number): Promise<void> {
    return this.http.delete(`/products/${id}`);
  }
}
