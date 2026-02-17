"use server";
import { auth } from "./auth";
import { headers } from "next/headers";
import prisma from "./prisma";
import { revalidatePath } from "next/cache";

//validación de rol
// función que verifica si es admin
async function checkIsAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user?.id) {
    throw new Error("No autorizado: usuario no autenticado");
  }

  // Obtener el usuario de la base de datos para verificar el rol
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user || user.role !== "admin") {
    throw new Error("No autorizado: se requiere rol de administrador");
  }
}

// CREATE
export async function createProduct(data: {
  Name: string;
  Description: string;
  Slug: string;
  Price: number;
  Stock: number;
}) {
  try {
    await checkIsAdmin();

    await prisma.product.create({
      data: {
        ...data,
        Price: Number(data.Price),
        Stock: Number(data.Stock),
      },
    });

    revalidatePath("/products");
    return { success: true };
  } catch (error: any) {
    if (error.message?.includes("No autorizado")) {
      return { success: false, error: error.message };
    }

    // Manejar errores de Prisma
    if (error.code === "P2002") {
      const field = error.meta?.target?.[0] || "campo";
      return {
        success: false,
        error: `Ya existe un producto con ese ${field}. Por favor, usa un valor diferente.`,
      };
    }

    console.error("Error creando producto:", error);
    return {
      success: false,
      error: error.message || "Error creando producto",
    };
  }
}

// READ ALL
export async function getProducts() {
  return await prisma.product.findMany({
    orderBy: { id: "desc" },
  });
}

// READ ONE
export async function getProductById(id: number) {
  return await prisma.product.findUnique({
    where: { id },
  });
}

// UPDATE
export async function updateProduct(
  id: number,
  data: {
    Name: string;
    Description: string;
    Slug: string;
    Price: number;
    Stock: number;
  },
) {
  try {
    await checkIsAdmin();

    await prisma.product.update({
      where: { id },
      data,
    });

    revalidatePath("/products");
    return { success: true };
  } catch (error: any) {
    if (error.message?.includes("No autorizado")) {
      return { success: false, error: error.message };
    }

    // Manejar errores de Prisma
    if (error.code === "P2002") {
      const field = error.meta?.target?.[0] || "campo";
      return {
        success: false,
        error: `Ya existe un producto con ese ${field}. Por favor, usa un valor diferente.`,
      };
    }

    console.error("Error actualizando producto:", error);
    return {
      success: false,
      error: error.message || "Error actualizando producto",
    };
  }
}

// DELETE
export async function deleteProduct(id: number) {
  try {
    await checkIsAdmin();

    await prisma.product.delete({
      where: { id },
    });

    revalidatePath("/products");
    return { success: true };
  } catch (error: any) {
    if (error.message?.includes("No autorizado")) {
      return { success: false, error: error.message };
    }
    console.error("Error eliminando producto:", error);
    return {
      success: false,
      error: error.message || "Error eliminando producto",
    };
  }
}
