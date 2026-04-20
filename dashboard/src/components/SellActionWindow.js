import React, {useContext , useState } from "react";

import { Link } from "react-router-dom";

import GeneralContext from "./GeneralContext";

import "./SellActionWindow.css";
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;



const SellActionWindow = ({uid}) => {
    console.log("SELL UID RECEIVED:", uid);
    
    const [stockQuantity , setStockQuantity] = useState(1);
    const [stockPrice , setStockPrice] = useState(0.0);
    
    const handleSellClick = async() => {
        
            await axios.post(`${API_URL}/newOrder`, {
            name: uid,
            qty: Number(stockQuantity),
            price: Number(stockPrice),
            mode: "SELL",
        });
            generalContext.closeSellWindow();
        };

    const generalContext = useContext(GeneralContext);
    const handleCancelClick = () => {
        generalContext.closeSellWindow();
    };

    return(
    <div className="container" id="sell-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(Number(e.target.value))}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              onChange={(e) => setStockPrice(Number(e.target.value))}
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>Margin required ₹140.65</span>
        <div>
          <button className="btn btn-blue" onClick={handleSellClick}>
            Sell
          </button>
          <button to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </button>
        </div>
      </div>
    </div>
    )
}

export default SellActionWindow;