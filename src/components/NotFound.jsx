import React from 'react'
import notfound from '../assets/Group 7504.png'
import Nav from './Nav'
function NotFound() {
  return (
    <div>
      <Nav />
      <div className='not-Found'>
        <img src={notfound} />
      </div>

    </div>
  )
}

export default NotFound