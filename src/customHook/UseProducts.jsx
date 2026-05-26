import React, { useEffect, useState } from 'react'

const UseProducts = (initialURL) => {
    const [products, setProducts] = useState()
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)

    async function fetchProducts(){
        try{
        const res = await axios.get(initialURL)
        if(res.data){
            setProducts(res.data.products)
            setLoading(false)
        }else{
            setError(true)
            setLoading(false)
        }
    }catch(error){
        setError(true)
    }finally{
        setLoading(false);
    }
}
useEffect(()=>{
},[initialURL])

  return {products,loading,error}
}

export default UseProducts