import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProtectedRoute = ({children}) => {
    const{user}=useContext(AuthContext);

    //If user is null redirect to login page
    if(!user)
    {
        return <Navigate to="/login"/>
    }
    //If user is true return to child page
    return children;
  }
  export default ProtectedRoute
