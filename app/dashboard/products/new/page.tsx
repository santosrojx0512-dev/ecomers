import { Product } from "@/app/api/products/data";
import { ProductForm } from "../components/productForm";


export default function NewProduct(){
    //datos de inicio para en nuevo producto
    const product : Product ={

        id: 0,
        name:"",
        description:"",
        brand: "",
        cover: "",
        rating:0,
        images: [],
        price:0,
        currency: "MXN",
        stock: 0,
    }
    return(
        <ProductForm
        product={product}
        />
    );
}