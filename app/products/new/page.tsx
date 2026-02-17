import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import prisma from "@/lib/prisma";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CreateProductForm } from "@/components/create-product-form";
import { Header } from "@/components/header";

export default async function NewProductPage() {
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

  return (
    <div className="container mx-auto py-10 max-w-lg">
      <Header />

      <Card>
        <CardHeader>
          <CardTitle>Crear Producto</CardTitle>
        </CardHeader>

        <CardContent>
          <CreateProductForm />
        </CardContent>
      </Card>
    </div>
  );
}
