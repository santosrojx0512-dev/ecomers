"use client"
import { Avatar, Card } from "@heroui/react";
import { Product } from "./api/products/data";
import Link from "next/link";

interface Props {
    product: Product; 
}

export function ProductCard({
    product,
}: Props) {
    return (
    <Link href={`/products/${product.id}`}> <Card className="w-[200px] gap-2">
                     <img
                       alt={product.name}
                       className="pointer-events-none aspect-square w-14 rounded-2xl object-cover select-none"
                       loading="lazy"
                       src={product.cover}
                     />
                     <Card.Header>
                       <Card.Title>{product.name}</Card.Title>
                       <Card.Description>
                         💲{product.price} {product.currency}
                       </Card.Description>
                       <Card.Description>
                         ⭐{product.rating} {product.stock} sold
                       </Card.Description>
                     </Card.Header>
                     <Card.Footer className="flex gap-2">
                       <Avatar aria-label={product.brand} className="size-5">
                         <Avatar.Image alt={product.brand} src={product.cover} />
                         <Avatar.Fallback className="text-xs">C</Avatar.Fallback>
                       </Avatar>
                       <span className="text-xs">{product.description}</span>
                     </Card.Footer>
                   </Card> 
                   </Link>
    );
}