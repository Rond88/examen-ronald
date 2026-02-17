"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Pagination } from "@/components/pagination";
import { DeleteProductButton } from "@/components/delete-product-button";
import { ProductsTableProps } from "@/model/product";

const ITEMS_PER_PAGE = 5;

export function ProductsTable({ products, isAdmin }: ProductsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;
  const currentProducts = products.slice(startIndex, endIndex);

  return (
    <div className="space-y-4">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>ID</TableHead>
            <TableHead>Nombre</TableHead>
            <TableHead>Descripción</TableHead>
            <TableHead>Precio</TableHead>
            <TableHead>Stock</TableHead>
            {isAdmin && <TableHead className="text-right">Acciones</TableHead>}
          </TableRow>
        </TableHeader>

        <TableBody>
          {currentProducts.map((product) => (
            <TableRow key={product.id}>
              <TableCell>{product.id}</TableCell>
              <TableCell>{product.Name}</TableCell>
              <TableCell>{product.Description}</TableCell>
              <TableCell>€{product.Price}</TableCell>
              <TableCell>{product.Stock}</TableCell>

              {isAdmin && (
                <TableCell className="text-right space-x-2">
                  <Link href={`/products/${product.id}/edit`}>
                    <Button variant="outline" size="sm">
                      Editar
                    </Button>
                  </Link>
                  <DeleteProductButton productId={product.id} />
                </TableCell>
              )}
            </TableRow>
          ))}
        </TableBody>
      </Table>

      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      )}

      <div className="text-sm text-muted-foreground text-center">
        Mostrando {startIndex + 1} - {Math.min(endIndex, products.length)} de{" "}
        {products.length} productos
      </div>
    </div>
  );
}
