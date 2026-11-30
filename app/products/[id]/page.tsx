import { products } from "@/app/api/products/data";
import { ProductForm } from "@/app/dashboard/products/components/productForm";

import { getProductByid } from "@/services/products-service";
import { notFound } from "next/navigation";

export default async function EditProductPage({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    // El id viene de la URL: /dashboard/products/5/edit -> id = "5"
    const { id } = await params;

    try {
        const product = await getProductByid(Number(id));

        return (
            <main>
                <h2>Editar producto</h2>
                <ProductForm product={product} />
            </main>
        );
    } catch {
        // Si el producto no existe, muestra la página 404
        notFound();
    }
}