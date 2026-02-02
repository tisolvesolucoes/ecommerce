"use client";

import { useState, useMemo, useEffect } from "react";
import { Header } from "@/components/header";
import { FiltersBar } from "@/components/filters-bar";
import { ProductsGrid } from "@/components/products-grid";
import { Pagination } from "@/components/pagination";
import { ProductModal } from "@/components/product-modal";
import { api } from "@/services/api"; // Importamos nossa API
import type { Product, ProductFilters } from "@/types/product";

const ITEMS_PER_PAGE = 8;

export default function Home() {
  // Começamos com array vazio em vez do mock
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [filters, setFilters] = useState<ProductFilters>({
    search: "",
    minPrice: "",
    maxPrice: "",
    sortBy: "",
  });

  // 1. Carregar dados do Backend ao abrir a tela
  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      const data = await api.getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Falha ao carregar produtos:", error);
    } finally {
      setLoading(false);
    }
  };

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

  // 2. Criar produto chamando o Backend
  const handleAddProduct = async (productData: Omit<Product, "id">) => {
    try {
      const newProduct = await api.createProduct(productData);
      // Adiciona na lista local para atualizar a tela sem precisar recarregar tudo
      setProducts((prev) => [newProduct, ...prev]);
      setCurrentPage(1);
      setIsModalOpen(false); // Fecha o modal aqui após sucesso
    } catch (error) {
      alert("Erro ao salvar produto. Verifique se o backend está rodando.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onNewProduct={() => setIsModalOpen(true)} />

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
           {/* Adicionamos loading visual simples */}
          {loading ? (
             <div className="text-center py-10">Carregando produtos...</div>
          ) : (
             <ProductsGrid products={paginatedProducts} />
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

      <ProductModal
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        onSubmit={handleAddProduct}
      />
    </div>
  );
}