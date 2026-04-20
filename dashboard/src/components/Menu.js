import React , {useState} from "react";
import {Link} from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;
const FRONTEND_URL = process.env.REACT_APP_FRONTEND_URL;


const Menu = () => {

  const [ selectedMenu , setSelectedMenu ] = useState(0);
  const [ isProfileCheck , setIsProfileCheck ] = useState(false);

  const navigate = useNavigate();

  const handleLogoutClick =  async() => {
    console.log("Logout button clicked ");
    try {
      await axios.post(
        
        `${API_URL}/logout`,
        {},
        { withCredentials: true }
      );

      window.location.href = `${FRONTEND_URL}/login`;
    } catch (error) {
      console.log(error);
    }
  };

  const handleMenuClick = (index)=>  {
    setSelectedMenu(index);
  };

  const handleProfileClick = (index)=> {
    setIsProfileCheck(!isProfileCheck);
  };


  const menuClass = "menu";
  const activeMenuClass = "menu selected";

  return (
    <div className="menu-container">
      <img src="logo.png" style={{width: "50px"}}></img>
      <div className="menus">
        <ul>
          <li>
            <Link 
            style={{textDecoration: "none"}}
            to="/"
            onClick={() => handleMenuClick(0)}
          >
            <p className={selectedMenu === 0 ? activeMenuClass : menuClass}>Dashboard</p>
            </Link>
          </li>

          <li>
            <Link 
            style={{textDecoration: "none"}}
            to="/orders"
            onClick={() => handleMenuClick(1)}
          >
            <p className={selectedMenu === 1 ? activeMenuClass : menuClass}>Orders</p>
            </Link>
          </li>

          <li>
            <Link 
            style={{textDecoration: "none"}}
            to="/holdings"
            onClick={() => handleMenuClick(2)}
          >
            <p className={selectedMenu === 2 ? activeMenuClass : menuClass}>Holdings</p>
            </Link>
          </li>
          
          <li>
            <Link 
            style={{textDecoration: "none"}}
            to="/positions"
            onClick={() => handleMenuClick(3)}
          >
            <p className={selectedMenu === 3 ? activeMenuClass : menuClass}>Positions</p>
            </Link>
          </li>

          <li>
            <Link 
            style={{textDecoration: "none"}}
            to="/funds"
            onClick={() => handleMenuClick(4)}
          >
            <p className={selectedMenu === 4 ? activeMenuClass : menuClass}>Funds</p>
            </Link>
          </li>
        </ul>
         <div className="profile"  onClick={handleProfileClick} >
          <div  className="avatar">ZU</div>
          <p  className="username">USERID</p>

          {isProfileCheck && (
            <div className="profile-dropdown">
              <button className="logout-btn" onClick={(e)=>{ e.stopPropagation(); handleLogoutClick();}}>Logout</button>
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
};

export default Menu;