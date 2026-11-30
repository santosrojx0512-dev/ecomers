"use client"

import { Product } from "@/app/api/products/data";
import { saveProduct, updateProduct } from "@/services/products-service";

import { Button, FieldError, Form, Input, Label, TextField } from "@heroui/react";
import { useRouter } from "next/navigation";
import { SyntheticEvent } from "react";

interface Props {
    product: Product;
}
export function ProductForm({ product }: Props) {
    const router = useRouter();

    // si el producto ya tiene id (mayor a 0), estamos editando
    const editando = product.id > 0;

    function handleSubmit(e: SyntheticEvent<HTMLFormElement>) {
        e.preventDefault();

        // leemos lo que se escribió en el formulario
        const formData = new FormData(e.currentTarget);
        const productData = Object.fromEntries(formData);

        // armamos el producto con los números como números
        const datos = {
            name: String(productData.name),
            description: String(productData.description),
            brand: String(productData.brand),
            cover: String(productData.cover),
            images: [String(productData.cover)],
            price: Number(productData.price),
            stock: Number(productData.stock),
            rating: Number(productData.rating),
            currency: "MXN",
        };

        // si tiene id se edita, si no se agrega
        const request = editando
            ? updateProduct(product.id, datos)
            : saveProduct(datos);

        request
            .then(() => {
                alert("Producto guardado");
                // regresamos a la lista
                router.push("/dashboard/products");
            })
            .catch((error) => {
                alert(`Error al guardar el producto: ${error.message}`);
            });
    }

    return (
        <Form className="flex w-96 flex-col gap-4 p-8" onSubmit={handleSubmit}>
            <TextField
                isRequired
                name="name"
                type="text"
                defaultValue={product.name}
                validate={(value) =>
                    value.length < 3 ? "El nombre debe tener al menos 3 letras" : null
                }
            >
                <Label>Nombre</Label>
                <Input placeholder="Computadora HP" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="description"
                type="text"
                defaultValue={product.description}
                validate={(value) =>
                    value.length < 8 ? "La descripción debe tener al menos 8 letras" : null
                }
            >
                <Label>Descripción</Label>
                <Input placeholder="Computadora portátil" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="brand"
                type="text"
                defaultValue={product.brand}
                validate={(value) =>
                    value.length < 2 ? "La marca debe tener al menos 2 letras" : null
                }
            >
                <Label>Marca</Label>
                <Input placeholder="HP" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="cover"
                type="url"
                defaultValue={product.cover}
                validate={(value) =>
                    !/^https?:\/\/.+/.test(value) ? "Ingresa una URL válida (http o https)" : null
                }
            >
                <Label>Imagen (URL)</Label>
                <Input placeholder="https://..." />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="price"
                inputMode="decimal"
                defaultValue={product.price ? product.price.toString() : ""}
                validate={(value) =>
                    isNaN(Number(value)) || Number(value) <= 0 ? "Ingresa un precio mayor a 0" : null
                }
            >
                <Label>Precio</Label>
                <Input placeholder="12000" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="stock"
                inputMode="numeric"
                defaultValue={product.stock ? product.stock.toString() : ""}
                validate={(value) =>
                    isNaN(Number(value)) || Number(value) < 0 ? "Ingresa un stock válido" : null
                }
            >
                <Label>Stock</Label>
                <Input placeholder="10" />
                <FieldError />
            </TextField>

            <TextField
                isRequired
                name="rating"
                inputMode="decimal"
                defaultValue={product.rating ? product.rating.toString() : ""}
                validate={(value) =>
                    isNaN(Number(value)) || Number(value) < 0 || Number(value) > 5
                        ? "El rating debe estar entre 0 y 5"
                        : null
                }
            >
                <Label>Rating</Label>
                <Input placeholder="4.5" />
                <FieldError />
            </TextField>

            <div className="flex gap-2">
                <Button type="submit">
                    {editando ? "Guardar cambios" : "Agregar"}
                </Button>
                <Button type="reset" variant="secondary">
                    Cancelar
                </Button>
            </div>
        </Form>
    );
}