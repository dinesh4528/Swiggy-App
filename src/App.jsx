import React from 'react'
import Menubar from './components/Menubar/Menubar'
import {Routes,Route} from 'react-router-dom';
import Home from './pages/Home/Home';
import Contact from './pages/Contact/Contact';
import ExploreFood from './pages/Explore/ExploreFood';
import Cart from './pages/Cart/Cart';
import FoodDetails from './pages/FoodDetails/FoodDetails';
import PlaceOrder from './pages/PlaceOrder/PlaceOrder';
import Register from './components/Register/Register';
import Login from './components/Login/Login';
import { ToastContainer } from 'react-toastify';

const App = () => {
  
  return (
    <div>
      <Menubar />
      <ToastContainer />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path='/home' element={<Home />} />
        <Route path='/contact' element={<Contact />}/>
        <Route path='/explore' element={<ExploreFood />}/>
        <Route path='/food/:id' element={<FoodDetails />}/>
        <Route path='/cart' element={ <Cart />}/>
        <Route path='/order' element={ <PlaceOrder />}/>
        <Route path='/login' element={ <Login />}/>
        <Route path='/register' element={ <Register />}/>
      </Routes>
    </div>
  )
}

export default App