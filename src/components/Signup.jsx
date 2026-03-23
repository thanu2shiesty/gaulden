import axios from 'axios'
import React, { useState } from 'react'
import { Link } from "react-router-dom"
const Signup = () => {
  // hooks-useState that will be updated later in the program 
  const [username,setUsername]=useState("")
  const [email,setEmail]=useState("")
  const [phone,setPhone]=useState("")
  const [password,setPassword]=useState("")

  const [Loading,setLoading]=useState("")
  const [error,setError]=useState("")
  const [success,setSuccess]=useState("")
  // onSubmit function that will handle submiting of our form to flask api
  const submit=async (e)=>{
    e.preventDefault()
    //console.log("Form submit clicked")
    setError("")
    setSuccess("")
    setLoading("please wait as we register you..")


    //we use try catch to arrest/ catch any error that might occur during submission of the form 
    try {
      // FormData objecty will hold all the users input which later will be sent to the server -flask api
      const data=new FormData()
      // append the key-value pairs to our data object 
      data.append("username",username)
      data.append("email",email)
      data.append("phone",phone)
      data.append("password",password)

      // send a post request to the backend through signup endpoint
      // we use axios library which helps in making different types of request methods
      // we can use await so that we can wait for the response before moving to execute other lines of code
      const response= await axios.post("http://melvin.alwaysdata.net/api/signup",data)
      console.log(response)
      setLoading("")
      setSuccess(response.data.message)

      // clear the form when the sign up is successfull
      setUsername("")
      setEmail("")
      setPhone("")
      setPassword("")

    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
    
    }

  }

  return (
    <div className='row mt-4 justify-content-center'>
      <div className='card shadow col-md-6 p-3 text-center'>
        <h1>Signup</h1>
        <h4 className='text-secondary'>{Loading}</h4>
        <h4 className='text-danger'>{error}</h4>
        <h4 className='text-success'>{success}</h4> 
        <form on onSubmit={submit}>
        {username}
          <input type="text" className='form-control' placeholder='Enter Username' required value={username} onChange={(e)=>setUsername(e.target.value)}/> <br />
        
        {email}
          <input type="text" className='form-control' placeholder='Enter Email' required value={email} onChange={(e)=>setEmail(e.target.value)}/> <br />
        
        {phone}
          <input type="tel" className='form-control' placeholder='Enter Phone' required value={phone} onChange={(e)=>setPhone(e.target.value)}/> <br />


        {password}
          <input type="password" className='form-control' placeholder='Enter Password' required value={password} onChange={(e)=>setPassword(e.target.value)}/>  <br />

          <button type='submit' className='btn btn-primary'>Sign Up</button>


        </form>

        <p className='text-secondary'>Already have an account? <Link to={'/signin'}>Sign In</Link> </p>

      </div>
    </div>
  )
}


export default Signup 