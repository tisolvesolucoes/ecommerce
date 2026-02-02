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

  updateProduct: async (id: string, product: Partial<Product>): Promise<Product> => {
    // Backend espera "quantidade", front não tem. Mantemos 10 ou o que vier.
    const payload = { ...product, quantidade: 10 };
    
    const res = await fetch(`${API_URL}/produtos/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    
    if (!res.ok) throw new Error("Erro ao atualizar produto");
    return res.json();
  },

  deleteProduct: async (id: string): Promise<void> => {
    const res = await fetch(`${API_URL}/produtos/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Erro ao deletar produto");
  },

};