"use client";

import { Button } from "@/components/ui/button";
import { deleteProduct } from "@/lib/actions";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { DeleteProductButtonProps } from "@/model/product";

export function DeleteProductButton({ productId }: DeleteProductButtonProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const confirmDelete = () => {
    toast("¿Estás seguro de que quieres eliminar este producto?", {
      action: {
        label: "Eliminar",
        onClick: () => handleDelete(),
      },
      cancel: {
        label: "Cancelar",
        onClick: () => {},
      },
      duration: 5000,
      position: "top-center",
    });
  };

  const handleDelete = () => {
    startTransition(async () => {
      const result = await deleteProduct(productId);

      if (result.success) {
        toast.success("Producto eliminado exitosamente");
        router.refresh();
      } else {
        toast.error(result.error || "Error eliminando producto");
      }
    });
  };

  return (
    <Button
      variant="destructive"
      size="sm"
      onClick={confirmDelete}
      disabled={isPending}
    >
      {isPending ? "Eliminando..." : "Eliminar"}
    </Button>
  );
}
