import { searchProducts } from "../dataSource";

// buscar por coincidencia parcial en nombre o marca
// Ejemplo: /api/products/search?q=hp
export async function GET(request: Request) {
    const url = new URL(request.url);
    const q = url.searchParams.get("q");

    if (!q) {
        return Response.json({
            error: true,
            message: "falta el texto a buscar, usa ?q=texto"
        }, {
            status: 400
        })
    }

    const products = await searchProducts(q);

    return Response.json(products);
}