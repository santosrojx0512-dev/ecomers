// app/dashboard/products/page.tsx
// Lista de administración: muestra todos los productos de la tabla

import Link from "next/link";
import { getProducts } from "@/services/products-service";
import { Table } from "@heroui/react";

export default async function ProductsPage() {
    // pedimos los productos a la API (que los lee de Supabase)
    const productsData = await getProducts();

    return (
        <main className="p-8">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-3xl font-bold">Productos</h2>

                {/* botón para ir a la página de agregar */}
                <Link
                    href="/dashboard/products/new"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                >
                    Agregar producto
                </Link>
            </div>

            {/* tabla de productos */}
            <Table>
                <Table.ScrollContainer>
                    <Table.Content aria-label="Lista de productos" className="min-w-[600px]">
                        <Table.Header>
                            <Table.Column isRowHeader>Name</Table.Column>
                            <Table.Column>Description</Table.Column>
                            <Table.Column>Brand</Table.Column>
                            <Table.Column>Price</Table.Column>
                            <Table.Column>Stock</Table.Column>
                            <Table.Column>Rating</Table.Column>
                            <Table.Column>Acciones</Table.Column>
                        </Table.Header>
                        <Table.Body>
                            {productsData.map((product) => (
                                <Table.Row key={product.id}>
                                    <Table.Cell>{product.name}</Table.Cell>
                                    <Table.Cell>{product.description}</Table.Cell>
                                    <Table.Cell>{product.brand}</Table.Cell>
                                    <Table.Cell>{product.price}</Table.Cell>
                                    <Table.Cell>{product.stock}</Table.Cell>
                                    <Table.Cell>{product.rating}</Table.Cell>
                                    <Table.Cell>
                                        {/* botón para ir a editar este producto */}
                                        <Link
                                            href={`/dashboard/products/${product.id}/edit`}
                                            className="text-blue-600 font-bold"
                                        >
                                            Editar
                                        </Link>
                                    </Table.Cell>
                                </Table.Row>
                            ))}
                        </Table.Body>
                    </Table.Content>
                </Table.ScrollContainer>
            </Table>
        </main>
    );
}