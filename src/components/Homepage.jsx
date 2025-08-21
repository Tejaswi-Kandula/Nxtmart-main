import React, { useContext, useEffect, useState } from 'react'
import '@fortawesome/fontawesome-free/css/all.min.css';
import './Homepage.css'
import Cookies from 'js-cookie';
import axios from 'axios';
import Nav from './Nav.jsx';
import arrowr from '../assets/arrow-right.png'
import Footer from './Footer.jsx';
import Item from './Item.jsx';
import { CartContext } from '../context/CartContext.jsx';
function Homepage() {

  const [all, setAll] = useState([])
  const { prods, setProds, myCart } = useContext(CartContext)

  useEffect(() => {
    const getItems = async () => {
      const res = await axios.get("https://apis2.ccbp.in/nxt-mart/category-list-details", {
        headers: {
          Authorization: `Bearer ${Cookies.get('token')}`
        }
      })
      setAll(res.data)
      setProds(res.data.categories.map((products) => {
        return {
          name: products.name, prodcts: products.products.map((item) => {
            return { prod: item, quantity: 0 }
          })
        }
      }))
    }
    getItems()
  }, [])
  console.log(prods)
  return (
    <>
      <Nav home={true} />
      <div className='main-pg'>
        <div className='sidebar'>
          <div className="categories-title">Categories</div>
          <ul className="categories-list">
            <li><a>All</a></li>
            {all.categories && all.categories.map(cat => <li key={cat.name}><a href={`#${cat.name}`}>{cat.name}</a></li>)}
          </ul>
        </div>
        <div className='items'>
          {prods.map((cat) => (
            <section className="section" id={cat.name} key={cat.name}>
              <div className='main-heading'>
                <h2>{cat.name}</h2>
                <img src={arrowr} />
              </div>
              <div className="products-row">
                {cat.prodcts &&
                  cat.prodcts.map((item, id) => {
                    // Find if the product exists in the cart to get its quantity
                    const cartItem = myCart.find(cartProd => cartProd.prod.id === item.prod.id);
                    const quantityInCart = cartItem ? cartItem.quantity : 0;
                    return <Item prod={item.prod} quant={quantityInCart} key={id} />
                  })
                }
              </div>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </>
  )
}
export default Homepage