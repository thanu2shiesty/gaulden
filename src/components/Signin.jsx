import axios from 'axios'
import React, { useState } from 'react'
import {  Link, useNavigate } from "react-router-dom"


const Signin = () => {
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  // hooks to imform user
  const [loading,setLoading]=useState("")
  const [error,setError]=useState("")

  // function to program
  const navigate=useNavigate()

  // function to handle signin
  const submit=async(e)=>{
    e.preventDefault() 
    
    
    // prevent default actions-reload
    // console.log ("signed in successfuly")
    
    try{

      // prepare our data using the FormData object
    // FormData allows storing of key value pairs by use of method append
    const data=new FormData()
    data.append("email",email)
    data.append("password",password)

    //sending post request to our flask api endpoint
    // axios is a library that help is sending of different https requests ei post/get ...
    // await is used in asyncronous function to pause for sometime untill the response has been received
    // response-anytime you make request to server we will always have a response which will be stored in the response variable
    const response=await axios.post("https://melvin.alwaysdata.net/api/signin",data)
    console.log(response)
    setLoading("")

    // check if successful by the use of the response 
    if (response.data.user){
      // redirect to get product component
      navigate("/")
    }else{
      setError(response.data.message)
    }
    
  } catch (error){
    setLoading("")
    setError(error.message)
  }
}
  return (
    
    <div className='row mt-4 justify-content-center'>
      <div className='card shadow col-md-6 p-3 text-center'>

        <h1>Sign In</h1>
        <h5>{error}</h5>
        <h5>{loading}</h5>
        <form onSubmit={submit}> 

        {email}
          <input type="email" className='form-control' placeholder='Email' required value={email} onChange={(e)=>setEmail(e.target.value)}/> <br />

        {password}
          <input type="password" className='form-control' placeholder='Password' required value={password} onChange={(e)=>setPassword(e.target.value)}/>  <br />

          <button type='submit' className='btn btn-primary'>Sign In</button>

        </form>

        <p className='text-secondary'>Don't have an account? <Link to={'/signup'}>Sign Up</Link> </p>
      </div>
    </div>
  )
}

export default Signin