// conexión con Supabase (server) + CRUD + buscar

import { cookies } from "next/headers";
import { createClient } from "@/utils/supabase/server";
import { Product } from "./data";

// crear el cliente de Supabase (lo uso en todas las funciones)
async function getSupabase() {
    const cookieStore = await cookies();
    return await createClient(cookieStore);
}

// leer todos los productos
export async function getAllProducts(): Promise<Product[]> {
    const supabase = await getSupabase();

    const { data, error } = await supabase.from("Products").select("*");

    if (error) throw new Error(error.message);

    return data as Product[];
}

// leer un producto por id (si no existe regresa null)
export async function getProductById(id: number): Promise<Product | null> {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("id", id)
        .maybeSingle();

    if (error) throw new Error(error.message);

    return data as Product | null;
}

// agregar un producto
export async function createProduct(product: Omit<Product, "id">): Promise<Product> {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from("Products")
        .insert(product)
        .select()
        .single();

    if (error) throw new Error(error.message);

    return data as Product;
}

// actualizar un producto por id (si no existe regresa null)
export async function updateProduct(id: number, changes: Partial<Product>): Promise<Product | null> {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from("Products")
        .update(changes)
        .eq("id", id)
        .select()
        .maybeSingle();

    if (error) throw new Error(error.message);

    return data as Product | null;
}

// eliminar un producto por id (si no existe regresa null)
export async function deleteProduct(id: number): Promise<Product | null> {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from("Products")
        .delete()
        .eq("id", id)
        .select()
        .maybeSingle();

    if (error) throw new Error(error.message);

    return data as Product | null;
}

// buscar por coincidencia parcial en nombre o marca
export async function searchProducts(text: string): Promise<Product[]> {
    const supabase = await getSupabase();

    const { data, error } = await supabase
        .from("Products")
        .select("*")
        .or(`name.ilike.%${text}%,brand.ilike.%${text}%`);

    if (error) throw new Error(error.message);

    return data as Product[];
}