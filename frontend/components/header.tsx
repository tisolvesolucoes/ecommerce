"use client";

import { Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onNewProduct: () => void;
}

export function Header({ onNewProduct }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Package className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              GerenciaPro
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Gestão de Produtos
            </p>
          </div>
        </div>

        <Button onClick={onNewProduct} className="gap-2">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline">Novo Produto</span>
          <span className="sm:hidden">Novo</span>
        </Button>
      </div>
    </header>
  );
}
