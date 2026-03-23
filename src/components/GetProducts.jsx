import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Carousel from './Carousel'

const GetProducts = () => {
  // hooks for array coming from flask api
  const [products, setProducts] = useState([]) // empty array
  const [loading, setLoading] = useState("")
  const [error, setError] = useState("")

  const navigate = useNavigate()
  const img_url = "https://melvin.alwaysdata.net/static/images/"

  // fuction to get the products
  const getProducts = async () => {
    setLoading("please wait as the products loads...")
    try {
      const response = await axios.get("https://melvin.alwaysdata.net/api/get_product_details")
      console.log(response)
      setLoading("")
      setProducts(response.data)
      // console.log(products)

    } catch (error) {
      setLoading("")
      setError("error.message")

    }
  }

  useEffect(() => { getProducts() }, [])
  return (
    <div className='row mt-4'>
      <Carousel />
      <h3 className='text-center text-primary'>Available Products</h3>
      <h3 className='text-info'>{loading}</h3>
      <h5 className='text-danger'>{error}</h5>

      {/* map over products array and display them */}
      {products.map((product) => (
        <div className='col-md-4 justify-content-center mb-4'>
          <div className='card shadow p-3 text-center'>
            <img src={img_url + product.product_photo} alt={products.product_photo} className='product_img mt-3' />
            <div className='card-body'>
              <h5 className='mt-2'>{product.product_name}</h5>
              <p className='text-muted'>{product.product_description}</p>
              <b className='text-warning'>ksh: {product.product_cost}</b> <br />
              <button className='btn btn-primary' onClick={() => navigate('/makepayment', { state: { product } })}>Buy Now</button>
            </div>

          </div>

        </div>
      ))


      }

    </div>
  )
}

export default GetProducts