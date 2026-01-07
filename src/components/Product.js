import React from 'react'

const Product=({ count, setcount })=> {
  return (
    <div>
        <button onClick={()=>setcount(count+1)}>Add to Cart</button>
    </div>
  )
}

export default Product