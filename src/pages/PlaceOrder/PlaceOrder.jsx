import React, { useContext, useState } from 'react';
import { assets } from '../../assets/assets';
import './PlaceOrder.css';
import axios from 'axios';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';
import { STRIPE_PUBLISHABLE_KEY } from '../../components/config/Config';
import { loadStripe } from '@stripe/stripe-js';
import { useNavigate } from 'react-router-dom';

const PlaceOrder = () => {
  const { foodList = [], token, quantities = {}  } = useContext(StoreContext);
  const navigate = useNavigate();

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

  
  const [data, setData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    phoneNumber: '',
    state: '',
    city: '',
    zip: ''
  });

  const onChangeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const onSubmitHandler = async (e) => {
    e.preventDefault();

    if (!cartItems || cartItems.length === 0) {
      toast.error("Your cart is empty!");
      return;
    }

    const orderData = {
      userAddress: `${data.firstName} ${data.lastName}, ${data.address}, ${data.city}, ${data.state} - ${data.zip}`,
      phoneNumber: data.phoneNumber,
      email: data.email,
      orderedItems: cartItems.map(item => ({
        foodId: item.id,
        quantity: item.quantity,
        price: item.price,
        name: item.name,
        description: item.description,
        imageUrl: item.imageUrl
      })),
      amount: total.toFixed(2),
      orderStatus: 'Preparing'
    };

    try {
      const response = await axios.post(
        'http://localhost:8080/api/orders/order',
        orderData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("Order response:", response.data);

      const { url }=response.data;

      if (url) {
        window.location.href=url;
      } else {
        toast.error("Failed to get checout URL");
        console.error("No URL in order response:", response.data);
      }
    } catch (err) {
      console.error("Error placing order:", err.response?.data || err);
      toast.error("An error occurred while placing order.");
    }
  };

  return (
    <div className="container">
      <main>
        <div className="py-5 text-center">
          <img className="d-block mx-auto mb-4" src={assets.logo} alt="logo" width="95" height="95" />
          <h2>Place Your Order</h2>
        </div>

        <div className="row g-1 mt-1">
          <div className="col-md-5 col-lg-4 order-md-last">
            <h4 className="d-flex justify-content-between align-items-center mb-3">
              <span className="text-primary">Your cart</span>
              <span className="badge bg-primary rounded-pill">{cartItems.length}</span>
            </h4>

            <ul className="list-group mb-3">
              {cartItems.map(item => (
                <li key={item.id} className="list-group-item d-flex justify-content-between lh-sm">
                  <div>
                    <h6 className="my-0">{item.name}</h6>
                    <small className="text-muted">{item.quantity} × ₹{item.price}</small>
                  </div>
                  <span className="text-muted">₹{(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div><h6>Shipping</h6></div>
                <span>₹{Shipping.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between lh-sm">
                <div><h6>Tax (5%)</h6></div>
                <span>₹{Tax.toFixed(2)}</span>
              </li>
              <li className="list-group-item d-flex justify-content-between">
                <span>Total (INR)</span>
                <strong>₹{total.toFixed(2)}</strong>
              </li>
            </ul>
          </div>

          <div className="col-md-7 col-lg-8">
            <h4 className="mb-3">Billing address</h4>
            <form onSubmit={onSubmitHandler}>
              <div className="row g-3">
                <div className="col-sm-6">
                  <label className="form-label">First name</label>
                  <input type="text" required name="firstName" className="form-control" value={data.firstName} onChange={onChangeHandler} />
                </div>
                <div className="col-sm-6">
                  <label className="form-label">Last name</label>
                  <input type="text" required name="lastName" className="form-control" value={data.lastName} onChange={onChangeHandler} />
                </div>
                <div className="col-12">
                  <label className="form-label">Email</label>
                  <input type="email" required name="email" className="form-control" value={data.email} onChange={onChangeHandler} />
                </div>
                <div className="col-12">
                  <label className="form-label">Phone Number</label>
                  <input type="text" required name="phoneNumber" className="form-control" value={data.phoneNumber} onChange={onChangeHandler} />
                </div>
                <div className="col-12">
                  <label className="form-label">Address</label>
                  <input type="text" required name="address" className="form-control" value={data.address} onChange={onChangeHandler} />
                </div>
                <div className="col-md-4">
                  <label className="form-label">State</label>
                  <select className="form-select" required name="state" value={data.state} onChange={onChangeHandler}>
                    <option value="">Choose...</option>
                    <option>Andhra Pradesh</option>
                    <option>Karnataka</option>
                    <option>Telangana</option>
                  </select>
                </div>
                <div className="col-md-5">
                  <label className="form-label">City</label>
                  <select className="form-select" required name="city" value={data.city} onChange={onChangeHandler}>
                    <option value="">Choose...</option>
                    <option>Hyderabad</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label className="form-label">Zip</label>
                  <input type="text" required name="zip" className="form-control" value={data.zip} onChange={onChangeHandler} />
                </div>
              </div>

              <hr className="my-4" />
              <button className="w-100 btn btn-primary btn-lg" type="submit">
                Continue to checkout
              </button>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default PlaceOrder;
