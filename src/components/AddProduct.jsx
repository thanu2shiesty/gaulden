import React, { useState } from 'react'
import axios from 'axios'


const AddProduct = () => {
  const [product_name,setProductName]=useState("")
  const [product_description,setProductDescription]=useState("")
  const [product_cost,setProductCost]=useState("")
  const [product_photo,setProductPhoto]=useState("")
  const [error,setError]=useState("")
  const [success,setSuccess]=useState("")
  const [loading,setLoading]=useState("")

  const submit=async (e) => {
    e.preventDefault()
    setLoading("please wait as we upload...")
    setError("")
    setSuccess("")
    try {

      
      // form data to prepare your data for submision 
      const data=new FormData()
      data.append("product_name",product_name)
      data.append("product_description",product_description)
      data.append("product_cost", product_cost)
      data.append("product_photo",product_photo)

      const response=await axios.post("https://melvin.alwaysdata.net/api/add_product",data)
      setLoading("")
      console.log(response)
      setSuccess(response.data.message)

    } catch (error) {
      setLoading("")
      setSuccess("")
      setError(error.message)
    }
  }

  return (
    <div className='row mt-4 justify-content-center'>
      <div className='card shadow text-center p-5 col-md-6'>
        <h1>Add Product</h1>
        <h6 className='text-danger'>{error}</h6>
        <h6 className='text-success'>{success}</h6>
        <form onSubmit={submit}>
          {product_name}
          <input type="text" className='form-control' placeholder='product name...' required value={product_name} onChange={(e)=>setProductName(e.target.value)}/> <br />

         {product_description}
          <input type="text" className='form-control' placeholder='product description...' required value={product_description} onChange={(e)=>setProductDescription(e.target.value)}/> <br />

          {product_cost}
          <input type="number" className='form-control' placeholder='product cost...' required value={product_cost} onChange={(e)=>setProductCost(e.target.value)}/> <br />

          <b className='text-primary'>Browse/upload product photo</b> <br />
          <input type="file" className='form-control' required accept='image/*' onChange={(e)=>setProductPhoto(e.target.files[0])}/> <br />

          <button type='submit' className='btn btn-primary'>Add Products</button>

        </form>
      </div>
    </div>
  )
}

export default AddProduct