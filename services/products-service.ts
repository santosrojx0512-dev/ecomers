// services/products-service.ts
// Funciones para consumir los endpoints de api/products

import { Product } from "@/app/api/products/data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000/api/";
//http://localhost:3000/dashboard/products

// Armar la ruta completa para los endpoints
function getApiUrl(path: string): string {
    return `${API_BASE_URL}${path}`;
}

// GET: /products (lista de productos)
export async function getProducts(): Promise<Product[]> {
    const response = await fetch(getApiUrl("/products"), {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`Error al obtener productos: ${response.status}`);
    }

    return (await response.json()) as Product[];
}

// GET: /products/:id (un producto)
export async function getProductByid(id: number): Promise<Product> {
    const response = await fetch(getApiUrl(`/products/${id}`), {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`Error al obtener el producto: ${response.status}`);
    }

    return (await response.json()) as Product;
}

// GET: /products/search?q=texto (buscar)
export async function searchProduct(query: string): Promise<Product[]> {
    const response = await fetch(getApiUrl(`/products/search?q=${query}`), {
        cache: "no-store",
    });

    if (!response.ok) {
        throw new Error(`Error al buscar productos: ${response.status}`);
    }

    return (await response.json()) as Product[];
}

// POST: /products (guardar un producto nuevo, sin id)
export async function saveProduct(product: Omit<Product, "id">): Promise<Product> {
    const response = await fetch(getApiUrl("/products"), {
        method: "POST",
        cache: "no-store",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product),
    });

    if (!response.ok) {
        throw new Error(`Error al guardar el producto: ${response.status}`);
    }

    // la API responde { status, message, product }, sacamos el producto
    const result = await response.json();
    return result.product as Product;
}

// PUT: /products/:id (actualizar un producto)
export async function updateProduct(
    id: number,
    product: Partial<Omit<Product, "id">>
): Promise<Product> {
    const response = await fetch(getApiUrl(`/products/${id}`), {
        method: "PUT",
        cache: "no-store",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product),
    });

    if (!response.ok) {
        throw new Error(`Error al actualizar el producto: ${response.status}`);
    }

    // la API responde { status, message, product }, sacamos el producto
    const result = await response.json();
    return result.product as Product;
}