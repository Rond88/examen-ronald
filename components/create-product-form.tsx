"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createProduct } from "@/lib/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function CreateProductForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    startTransition(async () => {
      const result = await createProduct({
        Name: formData.get("Name") as string,
        Description: formData.get("Description") as string,
        Slug: formData.get("Slug") as string,
        Price: Number(formData.get("Price")),
        Stock: Number(formData.get("Stock")),
      });

      if (result.success) {
        toast.success("Producto creado exitosamente");
        router.push("/products");
        router.refresh();
      } else {
        toast.error(result.error || "Error creando producto");
      }
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label>Nombre</Label>
        <Input name="Name" required disabled={isPending} />
      </div>

      <div>
        <Label>Descripción</Label>
        <Input name="Description" required disabled={isPending} />
      </div>

      <div>
        <Label>Slug</Label>
        <Input name="Slug" required disabled={isPending} />
      </div>

      <div>
        <Label>Precio</Label>
        <Input
          name="Price"
          type="number"
          step="0.01"
          required
          disabled={isPending}
        />
      </div>

      <div>
        <Label>Stock</Label>
        <Input name="Stock" type="number" required disabled={isPending} />
      </div>

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Creando..." : "Crear Producto"}
      </Button>
    </form>
  );
}
