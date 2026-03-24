import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Cart {
    items: Array<CartItem>;
}
export type ProductId = bigint;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface Product {
    id: ProductId;
    originalPrice: bigint;
    name: string;
    tags: Array<string>;
    description: string;
    isFeatured: boolean;
    category: Category;
    isNew: boolean;
    price: bigint;
}
export enum Category {
    men = "men",
    accessories = "accessories",
    shoes = "shoes",
    women = "women"
}
export interface backendInterface {
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    clearCart(): Promise<void>;
    getAllCategories(): Promise<Array<Category>>;
    getAllProducts(): Promise<Array<Product>>;
    getCart(): Promise<Cart>;
    getFeaturedProducts(): Promise<Array<Product>>;
    getNewArrivals(): Promise<Array<Product>>;
    getProductById(productId: ProductId): Promise<Product>;
    getProductsByCategory(category: Category): Promise<Array<Product>>;
    getProductsByTag(tag: string): Promise<Array<Product>>;
    removeFromCart(productId: ProductId): Promise<void>;
    searchProducts(searchTerm: string): Promise<Array<Product>>;
    updateQuantity(productId: ProductId, quantity: bigint): Promise<void>;
}
