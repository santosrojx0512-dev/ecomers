// app/dashboard/products/[id]/edit/page.tsx
// Página para editar un producto que ya existe

import { notFound } from "next/navigation";
import { getProductByid } from "@/services/products-service";
import { ProductForm } from "@/app/dashboard/products/components/productForm";

export default async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // el id viene de la URL: /dashboard/products/5/edit -> id = "5"
    const { id } = await params;

    // buscamos el producto con ese id
    const product = await getProductByid(Number(id)).catch(() => null);

    // si el producto no existe, mostramos la página 404
    if (!product) {
        notFound();
    }

    return (
        <main>
            <h2 className="text-3xl font-bold p-8">Editar producto</h2>
            <ProductForm product={product} />
        </main>
    );
}