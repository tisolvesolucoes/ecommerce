"use client";

import { PackageX } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types/product";

interface ProductsGridProps {
  products: Product[];
  onEdit: (product: Product) => void;   // Nova prop
  onDelete: (id: string) => void;       // Nova prop
}

export function ProductsGrid({ products, onEdit, onDelete }: ProductsGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card py-16">
        <PackageX className="mb-4 h-12 w-12 text-muted-foreground" />
        <h3 className="mb-1 text-lg font-medium text-foreground">
          Nenhum produto encontrado
        </h3>
        <p className="text-sm text-muted-foreground">
          Tente ajustar os filtros ou adicione um novo produto.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onEdit={onEdit}      // Passando para o Card
          onDelete={onDelete}  // Passando para o Card
        />
      ))}
    </div>
  );
}