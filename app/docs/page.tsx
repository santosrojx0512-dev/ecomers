import { Avatar, Button, Card } from "@heroui/react";
import { products } from "@/config/calcetas";

export default function DocsPage() {
  // Por ahora toma el primer producto de la lista automáticamente
  const product = products[0];

  return (
    <div className="flex flex-wrap gap-8 p-6">
      {/* Lado izquierdo: imagen grande y miniaturas */}
      <div className="flex flex-col gap-4">
        <Card className="w-[400px]">
          <img
            alt={product.name}
            className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
            loading="lazy"
            src={product.cover}
          />
        </Card>

        <div className="flex gap-4">
          {product.images?.map((imgUrl, index) => (
            <Card key={index} className="w-20"> 
              <img
                alt={`${product.name} vista ${index + 1}`}
                className="pointer-events-none aspect-square w-full rounded-2xl object-cover select-none"
                loading="lazy"
                src={imgUrl}
              />
            </Card>
          ))}
        </div>
      </div>

      {/* Lado derecho: información del producto */}
      <Card className="w-[450px] gap-2">
        <Card.Header>
          <Card.Title className="text-3xl mb-3">{product.name}</Card.Title>
          <Card.Description>
            ⭐{product.rating} {product.sold} vendidos
          </Card.Description>
          <p className="text-2xl font-bold text-green-500 mt-3 mb-3">
            \${product.price} {product.currency}
          </p>
          <Card.Description>{product.description}</Card.Description>
        </Card.Header>

        <div className="flex flex-col gap-2 px-4">
          <p className="font-bold">Variante del producto:</p>

          <span className="text-xs font-semibold">Talla</span>
          <select className="rounded-lg border px-3 py-2 text-sm bg-transparent">
            <option>Seleccionar talla</option>
            <option>Chica (CH)</option>
            <option>Mediana (M)</option>
            <option>Grande (G)</option>
          </select>

          <span className="text-xs font-semibold">Cantidad</span>
          <div className="w-10 rounded-lg border px-3 py-2 text-sm text-center">20</div>

          <span className="text-xs text-default-400">Stock disponible: {product.stock}</span>
        </div>

        <Card.Footer className="flex flex-col items-start gap-3">
          <div className="flex gap-2 items-center">
            <Avatar aria-label={product.brand} className="size-5">
              <Avatar.Image alt={product.brand} src={product.cover} />
              <Avatar.Fallback className="text-xs">C</Avatar.Fallback>
            </Avatar>
            <span className="text-xs font-medium">{product.brand}</span>
          </div>

          <Button variant="primary" className="w-full mt-2">
            Agregar al carrito
          </Button>
        </Card.Footer>
      </Card>
    </div>
  );
}