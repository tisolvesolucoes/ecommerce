"use client";

import { useState, useMemo, useEffect } from "react";
import { Header } from "@/components/header";
import { FiltersBar } from "@/components/filters-bar";
import { ProductsGrid } from "@/components/products-grid";
import { Pagination } from "@/components/pagination";
import { ProductModal } from "@/components/product-modal";
import { api } from "@/services/api"; 
import type { Product, ProductFilters } from "@/types/product";

const ITEMS_PER_PAGE = 8;

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  
  // Estado para controlar qual produto está sendo editado (null = criando novo)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [filters, setFilters] = useState<ProductFilters>({
    search: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "",
  });

  // 1. Carregar dados ao iniciar
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Falha ao carregar produtos:", error);
    } finally {
      setLoading(false);
    }
  };

  // Lógica de Filtros (Mantida igual)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower) ||
          p.category.toLowerCase().includes(searchLower)
      );
    }

    if (filters.minPrice) {
      result = result.filter((p) => p.price >= Number(filters.minPrice));
    }

    if (filters.maxPrice) {
      result = result.filter((p) => p.price <= Number(filters.maxPrice));
    }

    if (filters.sortBy) {
      switch (filters.sortBy) {
        case "price-asc":
          result.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          result.sort((a, b) => b.price - a.price);
          break;
        case "name":
          result.sort((a, b) => a.name.localeCompare(b.name));
          break;
      }
    }
    return result;
  }, [products, filters]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);

  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handleFiltersChange = (newFilters: ProductFilters) => {
    setFilters(newFilters);
    setCurrentPage(1);
  };

  // --- NOVAS FUNÇÕES (AQUI ESTÁ A MÁGICA) ---

  // Botão "Novo Produto" do Header
  const handleNewClick = () => {
    setEditingProduct(null); // Limpa a edição
    setIsModalOpen(true);    // Abre modal vazio
  };

  // Botão "Lápis" do Card
  const handleEditClick = (product: Product) => {
    setEditingProduct(product); // Salva quem estamos editando
    setIsModalOpen(true);       // Abre modal preenchido
  };

  // Botão "Lixeira" do Card
  const handleDeleteClick = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir este produto?")) return;
    
    try {
      await api.deleteProduct(id);
      loadProducts(); // Recarrega a lista
    } catch (error) {
      alert("Erro ao deletar produto.");
    }
  };

  // Função Unificada: Salvar (Serve para Criar e Editar)
  const handleSaveProduct = async (productData: Omit<Product, "id">) => {
    try {
      if (editingProduct) {
        // Se tem editingProduct, é ATUALIZAÇÃO (PUT)
        await api.updateProduct(editingProduct.id, productData);
      } else {
        // Se não tem, é CRIAÇÃO (POST)
        await api.createProduct(productData);
      }
      
      loadProducts(); // Recarrega a lista do backend
      setIsModalOpen(false);
      setEditingProduct(null);
    } catch (error) {
      alert("Erro ao salvar produto. Verifique o backend.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Passamos handleNewClick em vez de abrir o modal direto */}
      <Header onNewProduct={handleNewClick} />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6">
          <FiltersBar filters={filters} onFiltersChange={handleFiltersChange} />
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {loading ? "Carregando..." : (
              <>
                {filteredProducts.length}{" "}
                {filteredProducts.length === 1
                  ? "produto encontrado"
                  : "produtos encontrados"}
              </>
            )}
          </p>
        </div>

        <div className="mb-8">
          {loading ? (
             <div className="text-center py-10">Carregando produtos...</div>
          ) : (
             /* Passamos as funções de editar e deletar para o Grid */
             <ProductsGrid 
                products={paginatedProducts} 
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
             />
          )}
        </div>

        <div className="border-t border-border pt-6">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </main>

      {/* Passamos os dados iniciais (para edição) para o Modal */}
      <ProductModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleSaveProduct}
        initialData={editingProduct} 
      />
    </div>
  );
}