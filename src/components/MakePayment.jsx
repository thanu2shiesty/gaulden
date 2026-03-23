import axios from 'axios'
import React, { useState } from 'react'
import { useLocation } from 'react-router-dom'

export const MakePayment = () => {
      const img_url="https://melvin.alwaysdata.net/static/images/"


      // destructure/extract product that was parsed/send / from get product component 
      const {product}=useLocation().state || {}
      console.log(product)
      const [phone,setPhone]=useState("")
      const [message,setMessage]=useState("")
      const [error,setError]=useState("")

      const submit=async (e) => {
        e.preventDefault()
        setError("")
        setMessage("Please wait as we process your payment...")
        try {
            const data=new FormData()
            data.append("phone",phone)
            data.append("amount",product.product_cost)

            const response=await axios.post("http://melvin.alwaysdata.net/api/mpesa_payment",data)
            setMessage(response.data.message)

        } catch (error) {
            setMessage("")
            setError(error.message)
        }
      }

  return (
    <div className='row mt-3 justify-content-center text-center'>
        <h2 className='text-success'>Lipa Na M-pesa</h2>
        <h5 className='text-success'>{message}</h5>
        <h5 className='text-danger'>{error}</h5>
        <div className='col-md-6 text-center'>
            <div className='card shadow p-4'>
                <img src={img_url+product.product_photo} alt="" className='product_img'/>
                <div className='card-body'>
                    <h5>Product Name: {product.product_name}</h5>
                    <p>Product Desc: {product.product_description}</p>
                    <p>Cost: {product.product_cost}</p>


                    <form onSubmit={submit}>
                        <input type="tel" className='form-control' placeholder='254..' value={phone} onChange={(e)=>setPhone(e.target.value)}/>

                        <button type='submit' className='btn btn-success'>Pay Now</button>
                    </form>
                </div>

            </div>

        </div>
    </div>
  )
}

export default MakePayment