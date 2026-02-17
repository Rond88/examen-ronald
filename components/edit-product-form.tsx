"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { updateProduct } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { EditProductFormProps } from "@/model/product";

export function EditProductForm({
  productId,
  initialData,
}: EditProductFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await updateProduct(productId, {
        Name: formData.get("Name") as string,
        Description: formData.get("Description") as string,
        Slug: formData.get("Slug") as string,
        Price: Number(formData.get("Price")),
        Stock: Number(formData.get("Stock")),
      });

      if (result.success) {
        toast.success("Producto actualizado exitosamente");
        router.push("/products");
        router.refresh();
      } else {
        toast.error(result.error || "Error actualizando producto");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="Name">Nombre</Label>
        <Input
          id="Name"
          name="Name"
          defaultValue={initialData.Name}
          required
          disabled={isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="Description">Descripción</Label>
        <Input
          id="Description"
          name="Description"
          defaultValue={initialData.Description}
          required
          disabled={isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="Slug">Slug</Label>
        <Input
          id="Slug"
          name="Slug"
          defaultValue={initialData.Slug}
          required
          disabled={isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="Price">Precio</Label>
        <Input
          id="Price"
          name="Price"
          type="number"
          step="0.01"
          defaultValue={initialData.Price}
          required
          disabled={isPending}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="Stock">Stock</Label>
        <Input
          id="Stock"
          name="Stock"
          type="number"
          defaultValue={initialData.Stock}
          required
          disabled={isPending}
        />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Guardando..." : "Guardar Cambios"}
      </Button>
    </form>
  );
}
