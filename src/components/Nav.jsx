import React, { useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom';
import nxt from '../assets/Logo 2.png'
import logout from '../assets/logout.png'
import Cookies from 'js-cookie';
import { CartContext } from '../context/CartContext.jsx';
import './Nav.css'

function Nav(meta) {
  const navigate = useNavigate();
  const { myCart } = useContext(CartContext); 

  const uniqueItemCount = myCart ? myCart.length : 0;

  const logOut = () => {
    Cookies.remove('token');
    navigate('/login');
  };

  useEffect(() => {
    if (!Cookies.get('token')) {
      navigate('/login');
    }
  }, []);

  const cart = () => {
    navigate('/cart');
  }

  const home = () => {
    navigate('/');
  }

  return (
    <div className='navbar'>
      <div className='image2'>
        <img src={nxt} alt="NxtMart Logo" />
      </div>
      <div className='nav'>
        <p onClick={home} className={'para' + `${meta.home ? " color" : ""}`}>Home</p>
        <p onClick={cart} className={'para' + `${meta.cart ? " color" : ""}`}>
          Cart
          {/* Display the superscript count if it's greater than 0 */}
          {uniqueItemCount > 0 && <span className='cart-count'>{uniqueItemCount}</span>}
        </p>
        <div className='logout'>
          <img onClick={logOut} src={logout} alt="Logout" />
          <p>Logout</p>
        </div>
      </div>
    </div>
  )
}

export default Nav