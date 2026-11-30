import { getProductById, updateProduct, deleteProduct } from "../dataSource";

interface RouteParams {
    params: Promise<{
        id: string,
    }>
}

// obtener un producto por id
export async function GET(request: Request, { params }: RouteParams) {
    const { id } = await params;

    const product = await getProductById(Number(id));

    if (!product) {
        return Response.json({
            error: true,
            message: "producto no existe"
        }, {
            status: 404
        })
    }

    return Response.json(product);
}

// actualizar un producto por id
export async function PUT(request: Request, { params }: RouteParams) {
    const { id } = await params;
    const body = await request.json();

    const product = await updateProduct(Number(id), body);

    if (!product) {
        return Response.json({
            error: true,
            message: "producto no existe"
        }, {
            status: 404
        })
    }

    return Response.json({
        status: "success",
        message: "producto actualizado",
        product: product,
    });
}

// eliminar un producto por id
export async function DELETE(request: Request, { params }: RouteParams) {
    const { id } = await params;

    const product = await deleteProduct(Number(id));

    if (!product) {
        return Response.json({
            error: true,
            message: "producto no existe"
        }, {
            status: 404
        })
    }

    return Response.json({
        status: "success",
        message: "producto eliminado",
        product: product,
    });
}