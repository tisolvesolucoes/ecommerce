import { Product } from "@/types/product";

const API_URL = "http://localhost:3000";

export const api = {
  // Buscar todos os produtos
  getProducts: async (): Promise<Product[]> => {
    const res = await fetch(`${API_URL}/produtos`, { cache: "no-store" });
    if (!res.ok) throw new Error("Erro ao buscar produtos");
    return res.json();
  },

  // Criar novo produto
  createProduct: async (product: Omit<Product, "id">): Promise<Product> => {
    const payload = { ...product, quantidade: 10 }; 
    
    const res = await fetch(`${API_URL}/produtos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    
    if (!res.ok) throw new Error("Erro ao criar produto");
    return res.json();
  },
};