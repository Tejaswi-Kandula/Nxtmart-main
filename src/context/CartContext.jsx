import { createContext,useState } from "react";
export const CartContext = createContext()
export const CartProvider = ({ children })=> {
    const [myCart, setMyCart] = useState([]);
    const [prods,setProds]=useState([])
    return (
        <CartContext.Provider value={{ myCart, setMyCart, prods,setProds}}>
            {children}
        </CartContext.Provider>
    )
}
