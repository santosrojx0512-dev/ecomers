//declrar el tipo de producto
    //con interface o un 

 export interface Product {
    id: number,
    name: string,
    description: string,
    brand: string,
    images: string[],
    cover: string,
    price: number,
    currency: string,
    stock: number,
    rating: number,
}

// definir o crear una array temporal de products
 export const products: Product[] = [
    {
        id: 1,
        name: "computadora HP pavilition SD5000",
        description: "super computadora portatil",
        brand: "HP",
        images: ["https://mx-media.hptiendaenlinea.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/7/F/7F211LT-6_T1704928101.png"],
        cover: "https://mx-media.hptiendaenlinea.com/catalog/product/cache/b3b166914d87ce343d4dc5ec5117b502/7/F/7F211LT-6_T1704928101.png",
        price: 12000,
        currency: "MX",
        stock: 80,
        rating: 3.5,


    },
    {
        id: 2,
        name: "computadora LENOVO pavilition SD5000",
        description: "super computadora portatil",
        brand: "LENOVO",
        images: ["https://cdn5.coppel.com/pm/2261683-10.jpg"],
        cover: "https://cdn5.coppel.com/pm/2261683-10.jpg",
        price: 50000,
        currency: "MX",
        stock: 15,
        rating: 4.5,


    }

];