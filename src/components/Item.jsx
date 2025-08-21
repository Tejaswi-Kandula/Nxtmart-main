import React, { useState,useContext, useEffect } from 'react'
import './Item.css'
import { CartContext } from '../context/CartContext'

function Item({ prod , quant}) {
    const {myCart, setMyCart}=useContext(CartContext)
    const [quantity, setQuantity] = useState(0)
    const inc = () => {
        setQuantity(prev => prev + 1)
        
        const existingItem = myCart.find(item => item.prod.id === prod.id);

        if (existingItem) {
            const updatedCart = myCart.map(item =>
                item.prod.id === prod.id ? { ...item, quantity: item.quantity + 1 } : item
            );
            setMyCart(updatedCart);
        } else {
            setMyCart([...myCart, { prod, quantity: 1 }]);
        }
    }
    const dec = () => {
        setQuantity(prev => prev - 1);
        

        const existingItem = myCart.find(item => item.prod.id === prod.id);

        if (existingItem && existingItem.quantity > 1) {
            const updatedCart = myCart.map(item =>
                item.prod.id === prod.id ? { ...item, quantity: item.quantity - 1 } : item
            );
            setMyCart(updatedCart);
        } else {
            const updatedCart = myCart.filter(item => item.prod.id !== prod.id);
            setMyCart(updatedCart);
        }
    }

    useEffect(() => {
        setQuantity(quant > 0 ? quant : 0)
    },[quant])

    return (
        <div className="product-card" key={prod.id}>
            <img className='products' src={prod.image} alt={prod.name} />
            <div className='item'>
                <div>
                    <div className='text'>{prod.name}</div>
                    <div className='paras'>{prod.weight}</div>
                    <div>{prod.price}</div>
                </div>
                <div>
                    {
                        quantity > 0 ? <div className='inc-dec'>
                            <button className='inc' onClick={() => dec()}>-</button>
                            <span className='quantity'>{quantity}</span>
                            <button className='inc' onClick={() => inc()}>+</button>
                        </div> :
                            <button onClick={() => inc()}>Add</button>
                    }
                </div>
            </div>
        </div>
    )
}

export default Item