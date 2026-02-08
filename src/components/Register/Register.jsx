import axios from 'axios';
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify';
import { registerUser } from '../../Service/AuthService';
const Register = () => {
   const navigate=useNavigate();
  const [data,setData]=React.useState({
    fullname:"",
    email:"",
    password:""
  });
  const onChangeHandler=(e)=>{
    const name=e.target.name;
    const value=e.target.value;
    setData({...data,[name]:value});
  }

  const onSubmitHandler= async(e)=>{
    e.preventDefault();
    try {
    
    const response = await registerUser(data);
    
    if (response.status === 201) {
      toast.success("Registration Successful");
      navigate('/login');
    } else {
      toast.error("Registration Failed. Please try again.");
    }
  } catch (error) {
    console.error(error);
    toast.error("Unable to register. Please try again.");
  }
};
    
  

  return (
    <div className="container register-container">
    <div className="row">
      <div className="col-sm-9 col-md-7 col-lg-5 mx-auto">
        <div className="card border-0 shadow rounded-3 my-5">
          <div className="card-body p-4 p-sm-5">
            <h5 className="card-title text-center mb-5 fw-light fs-5">Sign Up</h5>
            <form onSubmit={onSubmitHandler}>
                <div className="form-floating mb-3">
                <input type="text" className="form-control" id="floatingNameInput" placeholder="Dinesh" name="fullname"  onChange={onChangeHandler} value={data.name} required/>
                <label htmlFor="floatingInput">Full Name</label>
              </div>
              <div className="form-floating mb-3">
                <input type="email" className="form-control" id="floatingEmailInput" placeholder="Dinesh@gmail.com" name="email"  onChange={onChangeHandler} value={data.email} required/>
                <label htmlFor="floatingEmail">Email address</label>
              </div>
              <div className="form-floating mb-3">
                <input type="password" className="form-control" id="floatingPassword" placeholder="Password" name="password"  onChange={onChangeHandler} value={data.password} required />
                <label htmlFor="floatingPassword">Password</label>
              </div>

              
              <div className="d-grid">
                <button className="btn btn-outline-primary btn-login text-uppercase mt-2 fw-bold" type="sign">Sign 
                  In</button>
              </div>
              <div className="d-grid">
                <button className="btn btn-outline-danger btn-login text-uppercase fw-bold " type="reset">Reset
                </button>
              </div>
              
              <div className="mt-4">
              Don't have an account? <Link to="/login">Sign Up</Link>
              </div>
              
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>

  )
}

export default Register