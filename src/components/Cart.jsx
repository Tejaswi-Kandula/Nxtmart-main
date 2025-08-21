import React, { useContext } from 'react'
import Footer from './Footer.jsx'
import Nav from './Nav.jsx'
import './Cart.css'
import { CartContext } from '../context/CartContext.jsx'
import Item from './Item.jsx'
import emptycart from '../assets/Logo.png'
import { useNavigate } from 'react-router-dom'
function Cart() {
  const { myCart } = useContext(CartContext)
  const navigate = useNavigate();

  // Calculate the total number of items and total price
  const totalItems = myCart.reduce((total, item) => total + item.quantity, 0);
  const totalBill = myCart.reduce((total, item) => {
    // Clean the price string by removing the currency symbol and then convert to a number
    const price = parseFloat(item.prod.price.replace('₹', ''));
    return total + (price * item.quantity);
  }, 0);
   const handleCheckout = () => {
    // Navigate to the payment successful page
    navigate('/payment-successful');
  };


  if (myCart.length === 0) {
    return (
      <>
        <Nav cart={true} />
        <div className='empty-cart-container'>
          <img src={emptycart} alt='Empty Cart' className='empty-cart-image' />
          <p className='empty-cart-text'>Your cart is empty</p>
        </div>
        <Footer />
      </>
    )
  }

  // Populated cart view
  return (
    <div className='cart-page'>
      <h1 className='item-heading'>Items</h1>
      <div className='cart-main-container'>
        <Nav cart={true} />
        <div className='cart-container'>
          <div className='cart-items-list'>
            {
              myCart.map((item, id) => {
                return <Item prod={item.prod} quant={item.quantity} key={id} />
              })
            }
          </div>
          {/* Bill Section */}
          <div className='bill-section'>
            <div className='bill-details'>
              <div className='total-items'>Total ({totalItems} items):</div>
              <div className='total-price'>₹ {totalBill.toFixed(2)}</div>
            </div>
            <button className='checkout-button' onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  )
}

export default Cart