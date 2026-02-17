import { getProductById } from "@/lib/actions";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { EditProductForm } from "@/components/edit-product-form";
import { Header } from "@/components/header";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  // Verificar autenticación y admin
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (user?.role !== "admin") {
    redirect("/products");
  }

  const { id } = await params;
  const numericId = Number(id);

  if (!numericId || isNaN(numericId)) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-destructive text-lg font-semibold">ID inválido</p>
      </div>
    );
  }

  const product = await getProductById(numericId);

  if (!product) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-destructive text-lg font-semibold">
          Producto no encontrado
        </p>
      </div>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-muted/40 p-4">
      <div className="w-full max-w-xl">
        <Header />

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Editar Producto</CardTitle>
          </CardHeader>

          <CardContent>
            <EditProductForm
              productId={numericId}
              initialData={{
                Name: product.Name,
                Description: product.Description,
                Slug: product.Slug,
                Price: product.Price,
                Stock: product.Stock,
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
