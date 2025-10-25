import React from 'react'
import {  Link, useNavigate } from 'react-router-dom'

const CartBackButton = () => {
 const navigate = useNavigate()
  return (
    <div>
        <Link to="/Cart">
        <button onClick={()=>navigate("/Cart")}   className="back-btn"> BACK   </button>
      </Link>
    </div>
  )
}

export default CartBackButton
