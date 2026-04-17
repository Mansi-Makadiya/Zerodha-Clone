import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { BrowserRouter , Routes , Router, Route} from 'react-router-dom';
import HomePage from './landing_page/Home/HomePage';
import AboutPage from './landing_page/about/AboutPage';
// import SignUp from './landing_page/SignUp/SignUp';
import PricingPage from './landing_page/Pricing/PricingPage';
import SupportPage from './landing_page/Support/SupportPage';
import ProductPage from './landing_page/Product/ProductPage';
import NavBar from './landing_page/NavBar';
import Footer from './landing_page/Footer';
import NotFound from './landing_page/NotFound';
import Login from './page/Login';
import SignUp from './page/Signup';


const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <BrowserRouter>
    <NavBar />
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/SignUp' element={<SignUp/>}/>
      <Route path='/About' element={<AboutPage/>}/>
      <Route path='/Product' element={<ProductPage/>}/>
      <Route path='/Pricing' element={<PricingPage/>}/>
      <Route path='/Support' element={<SupportPage/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='*' element={<NotFound/>}/>
    </Routes>
    <Footer />
  </BrowserRouter>
);

