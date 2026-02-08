import React, { useContext, useEffect, useState } from 'react';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import assets from '../../assets/assets';
import './Myorders.css';


const MyOrders = () => {

  const [token] = useContext(StoreContext);   // token from context
  const [data, setData] = useState([]);

  const fetchOrders = async () => {
    try {
      const response = await axios.get(
        'https://localhost:8000/api/orders',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setData(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) {
      fetchOrders();
    }
  }, [token]);

  return (
    <div className="container">
      <div className="py-5 row justify-content-center">
        <div className="col-11">
          <table>
            <tbody>
              {data.map((order, index) => (
                <tr key={index}>
                  <td>
                    <img src={assets.delivery} alt="" height={48} width={48} />
                  </td>

                  <td>
                    {order.orderItems.map((item, index) => {
                      if (index === order.orderItems.length - 1) {
                        return item.name + " X " + item.quantity;
                      } else {
                        return item.name + " X " + item.quantity + ", ";
                      }
                    })}
                  </td>

                  <td>&#x20B9;{order.amount.toFixed(2)}</td>

                  <td>Items: {order.orderItems.length}</td>

                  <td className="fw-bold text-capitalize">
                    &#x25cf; {order.orderStatus}
                  </td>

                  <td>
                    <button
                      className="btn btn-sm btn-warning"
                      onClick={fetchOrders}
                    >
                      <i className="bi bi-arrow-clockwise"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
