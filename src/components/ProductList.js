import React from 'react'

export const ProductList = ({cart, setCart}) => {

    const addItem = (price)=>{
        //spread operator-takes all the values from array and spread
        setCart([...cart,price])
    }
  return (
    <div>
        <button onClick={() => addItem(100)}>Add $100</button>
        <button onClick={() => addItem(200)}>Add $200</button>

    </div>
  )
}
