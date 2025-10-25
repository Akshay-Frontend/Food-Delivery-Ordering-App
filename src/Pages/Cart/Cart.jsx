import React, { useContext } from "react";
import "./Cart.css";
import { StoreContext } from "../../Context Api use/StoreContext";
import { useNavigate } from "react-router-dom";
import BackButton from "../../Components/BackButton/BackButton";


const Cart = () => {
  const { cartItem, getTotalCartAmount, food_list, removeFromCart } =
    useContext(StoreContext);
  const navigate = useNavigate();

  return (
    <>
    <div className="back-button">
        <BackButton />
      </div>
      <div className="cart ">
        <div className="cart-items">
          <div className="cart-items-tittle">
            <p>Items </p>
            <p>Tittle</p>
            <p>Price </p>
            <p>Quantity </p>
            <p>Total</p>
            <p>Remove </p>
          </div>
          <br />
          <hr />
          {food_list.map((item, indx) => {
            if (cartItem[item._id] > 0) {
              return (
                <div>
                  <div
                    key={indx}
                    className="cart-items-tittle   cart-items-item"
                  >
                    <img src={item.image} alt={item.image} />
                    <p> {item.name} </p>
                    <p> ${item.price} </p>
                    <p> {cartItem[item._id]} </p>
                    <p> $ {item.price * cartItem[item._id]} </p>
                    <p
                      onClick={() => removeFromCart(item._id)}
                      className="cross"
                    >
                      {" "}
                      x{" "}
                    </p>
                  </div>
                  <hr />
                </div>
              );
            }
          })}
        </div>
        <div className="cart-bottom">
          <div className="cart-total">
            <h3> Cart Total</h3>
            <div>
              <div className="cart-total-details">
                <p>Subtotal</p>
                <p> ${getTotalCartAmount()}</p>
              </div>
              <hr />
              <div className="cart-total-details">
                <p>Delivery Free</p>
                <p>$ {getTotalCartAmount() === 0 ? 0 : 2} </p>
              </div>
              <hr />
              <div className="cart-total-details">
                <b> Total</b>
                <b>
                  {" "}
                  ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
                </b>
              </div>
            </div>
            <button onClick={() => navigate("/Order")}>
              {" "}
              PROCEED TO CHECKOUT{" "}
            </button>
          </div>
          <div className="cart-promo-code">
            <div>
              <p>If you have a promo code, Enter it here </p>
              <div className="cart-promo-code-input">
                <input type="text" placeholder="promo code " />
                <button> Submit </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Cart;
