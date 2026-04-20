import React from "react";
import { Route, Routes } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import { GeneralContextProvider } from "./GeneralContext";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";

import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;

const Dashboard = () => {

  const navigate = useNavigate();

  useEffect(() => {
  const verifyUser = async () => {
    try {
      const { data } = await axios.post(
        `${API_URL}`,
        {},
        { withCredentials: true }
      );

      if (!data.status) {
        window.location.href = `${FRONTEND_URL}/login`;
      }
    } catch (error) {
      console.log(error);
      window.location.href = `${FRONTEND_URL}/login`;
    }
  };

  verifyUser();
}, []);

  return (
    
    <div className="dashboard-container">
      
       <GeneralContextProvider>
        <WatchList />
       </GeneralContextProvider>
        
        
      <div className="content">
        <Routes>
          <Route exact path="/" element={<Summary />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/holdings" element={<Holdings />} />
          <Route path="/positions" element={<Positions />} />
          <Route path="/funds" element={<Funds />} />
          
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;