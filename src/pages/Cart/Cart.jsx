import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/StoreContext';
import { Link, useNavigate } from 'react-router-dom';
import { calculateCartTotals } from '../../util/CartUtil';

const Cart = () => {
  const navigate = useNavigate();
  const { foodList = [], increaseQty, decreaseQty, quantities = {} } = useContext(StoreContext);

  console.log("Cart component quantities:", quantities);
  console.log("Cart component foodList:", foodList);

  const cartItems = foodList
    .map(food => ({
      ...food,
      quantity: quantities[food.id] || 0
    }))
    .filter(item => item.quantity > 0);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const Shipping = subtotal > 0 ? 60 : 0;
  const Tax = subtotal * 0.05;
  const total = subtotal + Shipping + Tax;

  const formatINR = (amount) =>
    new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' }).format(amount);


  return (
    <div className="container py-5">
      <h1 className="mb-5">Your Shopping Cart</h1>
      <div className="row">
        <div className="col-lg-8">
          {cartItems.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <div className="cart-body">
              {cartItems.map((food) => (
                <div key={food.id} className="card mb-3">
                  <div className="card-body d-flex justify-content-between align-items-center">
                    <div className="d-flex align-items-center">
                      <img
                        src={food.imageUrl}
                        alt={food.name}
                        style={{ width: 60, height: 60, borderRadius: 10 }}
                        className="img-fluid rounded"
                      />
                      <div className="ms-3">
                        <h6 className="mb-0">{food.name}</h6>
                        <small className="text-muted">{formatINR(food.price)}</small>
                      </div>
                    </div>

                    <div className="d-flex align-items-center gap-2">
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => decreaseQty(food.id)}>
                        -
                      </button>
                      <span>{food.quantity}</span>
                      <button className="btn btn-outline-secondary btn-sm" onClick={() => increaseQty(food.id)}>
                        +
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-start mb-4">
            <Link to="/home" className="btn btn-outline-primary">
              Continue Shopping
            </Link>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card cart-summary">
            <div className="card-body">
              <h5 className="card-title mb-4">Order Summary</h5>
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal</span>
                <span>{subtotal}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span>{Shipping}</span>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Tax</span>
                <span>{Tax}</span>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-4">
                <strong>Total</strong>
                <strong>{total}</strong>
              </div>
              <button className="btn btn-primary w-100" onClick={() => navigate('/order')}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
