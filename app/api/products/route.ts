import { getAllProducts, createProduct } from "./dataSource";

// listar todos los productos
// GET: localhost:3000/api/products
export async function GET() {
    const products = await getAllProducts();

    return Response.json(products);
}

// agregar un producto
// POST
export async function POST(request: Request) {
    const body = await request.json();

    // el id lo asigna la base de datos solito
    const newProduct = await createProduct(body);

    return Response.json({
        status: "success",
        message: "producto agregado",
        product: newProduct,
    });
}