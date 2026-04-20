import React , { useState , useEffect } from "react";

import { Link } from "react-router-dom";
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;


const Orders = () => {
  const [ allOrders , setAllOrders ] = useState([]);

  useEffect(() => { 
      axios.get(`${API_URL}/allOrders`).then((res) => { 
        console.log(res.data);
        setAllOrders(res.data);
      }) 
  } , []);

  return (
    <>
      <h3 className="title">Orders({allOrders.length})</h3>

      <div className="order-table">
        <table>
          <tr>
            <th>Name</th>
            <th>Qty.</th>
            <th>Price</th>
            <th>Mode</th>
          </tr>

          {allOrders.map((stock , index) => {

            const qty = Number(stock.qty) || 0;
            const price = Number(stock.price) || 0;
            
            return (
              <tr key={index}>
                <td>{stock.name}</td>
                <td>{qty}</td>
                <td>{price.toFixed(2)}</td>
                <td>{stock.mode}</td>
              </tr>
            );
         })}
        </table>

      </div>
    </>
  );
};
export default Orders;

