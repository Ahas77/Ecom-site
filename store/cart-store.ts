import {create} from "zustand";
import { persist } from "zustand/middleware";


export interface CartItem {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    quantity: number;
}

interface CartStore {
    items: CartItem[];
    addItem: {item: CartItem}
}

export const useCartStore = create<CartStore>()(persist(() => 




