"use client";

import getLoggedUserCart from "@/CartActions/getUserCart.action";
import {
  createContext,
  useEffect,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";


interface CartContextType {
  numberOfCartItem: number;
  setnumberOfCartItem: Dispatch<SetStateAction<number>>;
}


export const CartContext = createContext<CartContextType | undefined>(undefined);


interface CartContextProviderProps {
  children: ReactNode;
}

export default function CartContextProviders({
  children,
}: CartContextProviderProps) {
  const [numberOfCartItem, setnumberOfCartItem] = useState<number>(0);

  async function getUserCart() {
    try {
      const res = await getLoggedUserCart();
      console.log(res) ;

      if (res.status === "success") {
        let sum = 0;
        res.data.products.forEach((element: { count: number }) => {
          sum += element.count;
        });
        setnumberOfCartItem(sum);
      }
    } catch (err) {
      return err
    }
  }

  useEffect(() => {
    getUserCart();
  }, []);

  return (
    <CartContext.Provider value={{ numberOfCartItem, setnumberOfCartItem }}>
      {children}
    </CartContext.Provider>
  );
}
