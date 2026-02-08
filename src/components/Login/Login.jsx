import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import './Login.css'
import {StoreContext} from '../../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { login } from '../../Service/AuthService';  
const Login = () => {

  const {setToken,loadCartData}=useContext(StoreContext);
  const  navigate=useNavigate();
  const [data,setData]=useState({
    email:"",
    password:""
  });

  const onChangeHandler=(e)=>{
    const name=e.target.name;
    const value=e.target.value;
    setData({...data,[name]:value});
  }

   const onSubmitHandler = async (e) => {  
  e.preventDefault();  
  const response = await login(data);  
  const userToken = response.data.token;  
  setToken(userToken);  
  localStorage.setItem("token", userToken);  
  await loadCartData(userToken);  
  navigate("/");  
};  

  return (
    <div className="container login-container">
    <div className="row">
      <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
        <div className="card border-0 shadow rounded-3 my-5">
          <div className="card-body p-4 p-sm-5">
            <h5 className="card-title text-center mb-5 fw-light fs-5">Sign In</h5>
            <form onSubmit={onSubmitHandler}>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingInput" placeholder="name@example.com" name='email' onChange={onChangeHandler} value={data.email}/>
                <label htmlFor="floatingInput">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" name='password' onChange={onChangeHandler} value={data.password}/>
                <label htmlFor="floatingPassword">Password</label>
              </div>

              
              <div className="d-grid">
                <button className="btn btn-outline-primary btn-login text-uppercase fw-bold" type="submit">Sign
                  in</button>
              </div>
              <div className="d-grid">
                <button className="btn btn-outline-danger btn-login text-uppercase  mt-2 fw-bold" type="submit">Reset
                </button>
              </div>
              
              <div className="mt-4">
                Already have an account? <Link to="/register">Sign up</Link>
              </div>
              
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>

  )
}

export default Login