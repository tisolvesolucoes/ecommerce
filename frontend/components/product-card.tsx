"use client";

import Image from "next/image";
import { Tag, Pencil, Trash2 } from "lucide-react"; 
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; 
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onEdit: (product: Product) => void;  
  onDelete: (id: string) => void;
}

export function ProductCard({ product, onEdit, onDelete }: ProductCardProps) {
    const formatPrice = (price: number) => {
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  return (
    <Card className="group overflow-hidden transition-all hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product.imageUrl || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <Badge
          variant="secondary"
          className="absolute right-2 top-2 gap-1 bg-card/90 backdrop-blur-sm"
        >
          <Tag className="h-3 w-3" />
          {product.category}
        </Badge>
      </div>
      <CardContent className="p-4">
        <h3 className="mb-1 line-clamp-1 font-semibold text-foreground">
          {product.name}
        </h3>
        <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
          {product.description}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-foreground">
            {formatPrice(product.price)}
          </span>
        </div>

        <div className="flex gap-2">
            <Button variant="outline" size="icon" onClick={() => onEdit(product)}>
                <Pencil className="h-4 w-4" />
            </Button>
            <Button variant="destructive" size="icon" onClick={() => onDelete(product.id)}>
                <Trash2 className="h-4 w-4" />
            </Button>
        </div>

      </CardContent>
    </Card>
  );
}
