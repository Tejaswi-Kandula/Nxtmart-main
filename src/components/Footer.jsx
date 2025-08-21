import React from 'react'

function Footer() {
  return (
    <div>
      <div className='footer'>
        <div className="contact-section">
          <p>For any queries, contact +91-9876543210<br />
            or mail us help@nxtmart.co.in</p>
        </div>

        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-pinterest-p"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
        </div>

        <div className="copyright">
          <p>Copyright © 2023 NxtMart Grocery Supplies Pvt Ltd</p>
        </div>
      </div>
    </div>
  )
}

export default Footer
