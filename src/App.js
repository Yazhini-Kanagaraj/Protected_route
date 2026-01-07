// // import logo from './logo.svg';
// import './App.css';
// import { useState } from 'react';
// // import Product from './components/Product';
// import CartSummary from './components/CartSummary';
// import NavBar from './components/NavBar';
// import { ProductList } from './components/ProductList';

// function App() {
//   //create usestate
//   // const [count,setcount]=useState(0);
//   const [cart,setCart] =useState([]) 
//    return (
//     <div className="App">
//       <NavBar cartCount={cart.length}/>
//       <ProductList cart={cart} setCart={setCart} />
//       <CartSummary cart={cart} />
//       {/* <Product count={count} setcount={setcount} />
//       <CartSummary count={count} /> */}
//     </div>
//   );
// }

// export default App;
 

import { Route, Routes } from 'react-router-dom';
import './App.css';
import Home from './components/Home';
import Login from './components/Login';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './components/Dashboard';
function App()
{
  <Routes>
    <Route path='/' element={<Home />} />
    <Route path='/login' element={<Login />} />
    <Route path='/' element={
      <ProtectedRoute>
        <Dashboard/>
      </ProtectedRoute>
    }>
    </Route>
  </Routes>
}
export default App;