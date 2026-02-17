import Link from "next/link";
import { getProducts } from "@/lib/actions";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProductsTable } from "@/components/products-table";
import { Header } from "@/components/header";

export default async function ProductsPage() {
  // Verificar autenticación
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    redirect("/sign-in");
  }

  const products = await getProducts();

  // Verificar si el usuario es admin
  let isAdmin = false;
  if (session.user.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
    });
    isAdmin = user?.role === "admin";
  }

  return (
    <div className="container mx-auto py-10">
      <Header />

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Lista de Productos</CardTitle>

          {/* Solo admin */}
          {isAdmin && (
            <Link href="/products/new">
              <Button>+ Crear Producto</Button>
            </Link>
          )}
        </CardHeader>

        <CardContent>
          <ProductsTable products={products} isAdmin={isAdmin} />
        </CardContent>
      </Card>
    </div>
  );
}
